/**
 * Semana 6 — Capa API
 * createOfferHandler contra PostgreSQL real.
 * Limpieza: TRUNCATE CASCADE antes de cada test.
 */
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import pg from "pg";

const url = process.env.DATABASE_URL;

describe.skipIf(!url)("API + BD real: createOfferHandler", () => {
  let pool: pg.Pool;

  beforeAll(() => {
    const nombreBd = new URL(url!).pathname.replace("/", "");
    if (!nombreBd.endsWith("_test")) {
      throw new Error(`La BD "${nombreBd}" no termina en _test.`);
    }
    pool = new pg.Pool({ connectionString: url, max: 1 });
  });

  beforeEach(async () => {
    await pool.query(`
      TRUNCATE offers, offer_events, vehicles, profiles, "user"
      RESTART IDENTITY CASCADE
    `);
  });

  afterAll(async () => {
    await pool?.end();
  });

  async function seedUsuario(id: string, email: string, verified = true) {
    await pool.query(
      `INSERT INTO "user" (id, name, email, "emailVerified", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, NOW(), NOW())
       ON CONFLICT (id) DO NOTHING`,
      [id, email.split("@")[0], email, verified],
    );
    await pool.query(
      `INSERT INTO profiles (user_id, display_name, email, role, verification_status, account_status)
       VALUES ($1, $2, $3, 'cliente', 'verificado', 'activo')
       ON CONFLICT (user_id) DO NOTHING`,
      [id, email.split("@")[0], email],
    );
  }

  async function seedVehiculo(ownerId: string, price = 50_000_000) {
    const { rows } = await pool.query(
      `INSERT INTO vehicles (
         user_id, title, brand, model, year, mileage, price,
         condition, fuel, transmission, body_type, city, description,
         image_url, listing_type, status
       ) VALUES (
         $1, 'Toyota Corolla 2019', 'Toyota', 'Corolla', 2019, 40000, $2,
         'usado', 'gasolina', 'automatica', 'sedan', 'Bogotá', 'Prueba API',
         'https://example.com/t.jpg', 'venta', 'activo'
       ) RETURNING id`,
      [ownerId, price],
    );
    return rows[0].id as number;
  }

  it("caso feliz: crea la oferta y queda persistida en la BD", async () => {
    await seedUsuario("seller-1", "seller@test.com");
    await seedUsuario("buyer-1", "buyer@test.com", true);
    const vehicleId = await seedVehiculo("seller-1", 50_000_000);

    const { createOfferHandler } = await import("../../src/lib/market");
    const result = await createOfferHandler(
      { userId: "buyer-1" },
      { vehicleId, offerType: "compra", amount: 45_000_000 },
    );

    expect(result.id).toBeTypeOf("number");

    const { rows } = await pool.query(
      `SELECT vehicle_id, buyer_id, offer_type, amount, status
       FROM offers WHERE id = $1`,
      [result.id],
    );
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      vehicle_id: vehicleId,
      buyer_id: "buyer-1",
      offer_type: "compra",
      status: "pendiente",
    });
    expect(Number(rows[0].amount)).toBe(45_000_000);
  });

  it("monto mayor al precio: lanza error y NO inserta en offers", async () => {
    await seedUsuario("seller-1", "seller@test.com");
    await seedUsuario("buyer-1", "buyer@test.com", true);
    const vehicleId = await seedVehiculo("seller-1", 40_000_000);

    const { createOfferHandler } = await import("../../src/lib/market");
    await expect(
      createOfferHandler(
        { userId: "buyer-1" },
        { vehicleId, offerType: "compra", amount: 50_000_000 },
      ),
    ).rejects.toThrow(/mayor al precio/i);

    const { rows } = await pool.query(`SELECT id FROM offers`);
    expect(rows).toHaveLength(0);
  });

  it("email no verificado: lanza error y NO inserta en offers", async () => {
    await seedUsuario("seller-1", "seller@test.com");
    await seedUsuario("buyer-1", "buyer@test.com", false);
    const vehicleId = await seedVehiculo("seller-1");

    const { createOfferHandler } = await import("../../src/lib/market");
    await expect(
      createOfferHandler(
        { userId: "buyer-1" },
        { vehicleId, offerType: "compra", amount: 30_000_000 },
      ),
    ).rejects.toThrow(/confirma tu correo/i);

    const { rows } = await pool.query(`SELECT id FROM offers`);
    expect(rows).toHaveLength(0);
  });
});