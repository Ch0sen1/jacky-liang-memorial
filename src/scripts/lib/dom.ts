/** Query helpers that fail loudly (in the console) instead of with "cannot read property of null". */
export function $<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
}

export const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] => [
  ...root.querySelectorAll<T>(selector),
];

/** Restart a CSS animation by toggling its class. */
export function replayClass(el: Element, className: string): void {
  el.classList.remove(className);
  void (el as HTMLElement).offsetWidth; // force reflow
  el.classList.add(className);
}
