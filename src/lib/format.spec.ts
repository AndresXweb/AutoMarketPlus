import { describe, it, expect, vi, afterEach } from "vitest";
import {
  formatCop,
  formatKm,
  formatDate,
  isExpired,
  isExpiringSoon,
  digitsPhone,
  whatsappHref,
  mailtoHref,
} from "./format";

afterEach(() => {
  vi.useRealTimers();
});

describe("formatCop / formatKm", () => {
  it("formatea moneda y km", () => {
    expect(formatCop(1500000)).toMatch(/1\.500\.000|1,500,000/);
    expect(formatKm(42000)).toMatch(/42\.000|42,000/);
  });
});

describe("formatDate", () => {
  it("maneja vacío, inválido y válido", () => {
    expect(formatDate(null)).toBe("Sin registrar");
    expect(formatDate("no-fecha")).toBe("no-fecha");
    expect(formatDate("2024-06-15")).toMatch(/2024/);
  });
});

describe("isExpired / isExpiringSoon", () => {
  it("detecta vencido y por vencer", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-06-15T12:00:00Z"));

    expect(isExpired(null)).toBe(false);
    expect(isExpired("2024-06-14")).toBe(true);
    expect(isExpired("2024-06-16")).toBe(false);

    expect(isExpiringSoon(null)).toBe(false);
    expect(isExpiringSoon("2024-06-14")).toBe(false); // ya vencido
    expect(isExpiringSoon("2024-06-20")).toBe(true);
    expect(isExpiringSoon("2025-01-01")).toBe(false);
  });
});

describe("digitsPhone / whatsappHref / mailtoHref", () => {
  it("normaliza teléfono y arma links", () => {
    expect(digitsPhone("")).toBe("");
    expect(digitsPhone("3001234567")).toBe("573001234567");
    expect(digitsPhone("573001234567")).toBe("573001234567");

    expect(whatsappHref("", "hola")).toBe("");
    expect(whatsappHref("3001234567", "hola")).toContain("wa.me/573001234567");
    expect(whatsappHref("3001234567", "hola")).toContain("text=hola");

    expect(mailtoHref("a@b.com", "Asunto", "Cuerpo")).toContain("mailto:a@b.com");
    expect(mailtoHref("a@b.com", "Asunto", "Cuerpo")).toContain("subject=");
  });
});