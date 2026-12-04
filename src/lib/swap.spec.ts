import { describe, it, expect } from "vitest";
import { parseSwapPrefs, vehicleMatchesPrefs, emptySwapPrefs } from "./swap";

const vehicle = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  mileage: 40000,
  condition: "usado",
  fuel: "gasolina",
  transmission: "automatica",
  bodyType: "sedan",
  city: "Bogotá",
  price: 55000000,
};

describe("parseSwapPrefs", () => {
  it("devuelve any:true por defecto", () => {
    expect(parseSwapPrefs(null)).toEqual({ any: true });
    expect(parseSwapPrefs(undefined, false)).toEqual({ any: false });
  });

  it("parsea JSON válido", () => {
    const raw = JSON.stringify({ any: false, brand: "Mazda", yearMin: 2018 });
    expect(parseSwapPrefs(raw)).toEqual({ any: false, brand: "Mazda", yearMin: 2018 });
  });

  it("ignora JSON inválido", () => {
    expect(parseSwapPrefs("{no-json}")).toEqual({ any: true });
  });
});

describe("emptySwapPrefs", () => {
  it("retorna any:true", () => {
    expect(emptySwapPrefs()).toEqual({ any: true });
  });
});

describe("vehicleMatchesPrefs", () => {
  it("acepta si prefs es null o any", () => {
    expect(vehicleMatchesPrefs(vehicle, null)).toBe(true);
    expect(vehicleMatchesPrefs(vehicle, { any: true })).toBe(true);
  });

  it("filtra por brand, model, year, mileage, price", () => {
    expect(vehicleMatchesPrefs(vehicle, { any: false, brand: "Mazda" })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, brand: "Toyota" })).toBe(true);
    expect(vehicleMatchesPrefs(vehicle, { any: false, model: "olla" })).toBe(true);
    expect(vehicleMatchesPrefs(vehicle, { any: false, model: "Civic" })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, yearMin: 2021 })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, yearMax: 2019 })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, mileageMax: 30000 })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, priceMin: 60000000 })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, priceMax: 40000000 })).toBe(false);
  });

  it("filtra por condition, fuel, transmission, bodyType, city", () => {
    expect(vehicleMatchesPrefs(vehicle, { any: false, condition: "nuevo" })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, fuel: "diesel" })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, transmission: "manual" })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, bodyType: "suv" })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, city: "Cali" })).toBe(false);
    expect(vehicleMatchesPrefs(vehicle, { any: false, city: "Bogotá" })).toBe(true);
  });
});