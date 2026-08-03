export type IntakeSubmitResult = { id?: string; demo?: boolean; error?: string };

export class IntakeSubmissionError extends Error {
  constructor(message: string, readonly timedOut = false) {
    super(message);
  }
}

export async function submitWebsiteIntake(
  form: FormData,
  idempotencyKey: string,
  options: { fetcher?: typeof fetch; timeoutMs?: number } = {},
) {
  const fetcher = options.fetcher ?? fetch;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 20_000);
  try {
    const response = await fetcher("/api/platform/intakes", {
      method: "POST",
      body: form,
      signal: controller.signal,
      headers: { "idempotency-key": idempotencyKey },
    });
    const result = await response.json().catch(() => ({})) as IntakeSubmitResult;
    if (!response.ok) throw new IntakeSubmissionError(result.error || "The intake could not be saved.");
    return result;
  } catch (error) {
    if (error instanceof IntakeSubmissionError) throw error;
    const timedOut = error instanceof DOMException && error.name === "AbortError";
    throw new IntakeSubmissionError(timedOut ? "The connection timed out." : "The intake could not be saved.", timedOut);
  } finally {
    clearTimeout(timeout);
  }
}

