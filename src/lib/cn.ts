import { twMerge } from "tailwind-merge";

/**
 * Koşullu className birleştirir; çakışan Tailwind sınıflarında sonuncusu kazanır.
 * Örn. cn("inline-flex", "hidden") -> "hidden". Bu sayede bileşenlere dışarıdan
 * verilen sınıflar varsayılanları güvenle ezer.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}
