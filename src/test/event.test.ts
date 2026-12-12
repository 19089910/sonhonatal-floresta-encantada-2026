import { describe, expect, it } from "vitest";
import { event } from "@/lib/event";

describe("Informações do cartaz", () => {
  it("ocorre de 18 a 27 de dezembro", () => {
    expect([event.startDay, event.endDay, event.month]).toEqual([18, 27, "dezembro"]);
  });
  it("não tem sessão no dia 24", () => {
    expect(event.excludedDays).toEqual([24]);
  });
  it("tem sessões às 17h e 20h nos fins de semana", () => {
    expect(event.weekendSessions).toEqual([17, 20]);
  });
  it("tem sessão às 20h de segunda a sexta", () => {
    expect(event.weekdaySessions).toEqual([20]);
  });
  it("tem entrada gratuita", () => {
    expect(event.admissionPrice).toBe(0);
  });
  it("tem estacionamento gratuito", () => {
    expect(event.parkingPrice).toBe(0);
  });
});