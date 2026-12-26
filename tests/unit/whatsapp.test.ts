import { expect, it } from "vitest";
import { whatsappLink } from "@/lib/whatsapp";
import { sq } from "@/messages/sq";

it("keeps only the digits of the number", () => {
  expect(whatsappLink("+00 (0) 123-456")).toBe("https://wa.me/000123456");
});

it("carries the message intact", () => {
  const text = sq.result.registerMessage("B1", sq.test.goals.family);
  expect(new URL(whatsappLink("123", text)).searchParams.get("text")).toBe(text);
});
