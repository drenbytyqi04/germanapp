import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("app/globals.css", "utf8");

function luminance(token: string) {
  const hex = css.match(new RegExp(`--color-${token}: #([0-9a-f]{6});`))?.[1];
  if (!hex) throw new Error(`Colour token not found: ${token}`);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

describe("colour tokens", () => {
  it.each([
    ["ink", "gold"],
    ["ink", "cream"],
    ["ink", "sand"],
    ["muted", "cream"],
    ["muted", "white"],
    ["red", "cream"],
    ["red", "white"],
    ["success", "cream"],
    ["success", "white"],
    ["cream", "ink"],
    ["cream", "red"],
    ["white", "red"],
  ])("%s text on %s meets WCAG AA", (text, background) => {
    expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
  });
});
