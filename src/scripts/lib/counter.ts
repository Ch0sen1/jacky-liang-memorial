import { COUNTER_API } from "../../config";

interface CounterResponse {
  value: number;
}

const isCounterResponse = (x: unknown): x is CounterResponse =>
  typeof x === "object" && x !== null && typeof (x as CounterResponse).value === "number";

/**
 * Read (`hit = false`) or increment (`hit = true`) a shared counter.
 * A key that has never been hit returns 404, which means 0.
 */
export async function counter(path: string, hit = false, fetchImpl: typeof fetch = fetch): Promise<number> {
  const res = await fetchImpl(`${COUNTER_API}/${hit ? "hit" : "get"}/${path}`);
  if (res.status === 404) return 0;
  if (!res.ok) throw new Error(`Counter ${path} failed: HTTP ${res.status}`);
  const body: unknown = await res.json();
  if (!isCounterResponse(body)) throw new Error(`Counter ${path}: unexpected response`);
  return body.value;
}
