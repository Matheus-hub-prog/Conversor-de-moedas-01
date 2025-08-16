import type { Currency } from "./types";
import { rates } from "./data/rates";

export default function convert(
  amount: number,
  from: Currency,
  to: Currency
): number {
  const currentRate = rates[from][to];

  const convertedAmount = amount * currentRate;

  return +convertedAmount.toFixed(2);
}

export function setupCounter(element: HTMLButtonElement) {
  let counter = 0
  const setCounter = (count: number) => {
    counter = count
    element.innerHTML = `count is ${counter}`
  }
  element.addEventListener('click', () => setCounter(counter + 1))
  setCounter(0)
}
