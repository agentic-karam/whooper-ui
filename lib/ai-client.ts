export class AIServiceError extends Error {
  constructor(
    message: string,
    public status: number,
    public body?: unknown,
  ) {
    super(message);
    this.name = "AIServiceError";
  }
}

export const callAIService = async <T>(
  path: string,
  body: Record<string, unknown>,
): Promise<T> => {
  const baseUrl = process.env.AI_SERVICE_URL;
  const secret = process.env.AI_SERVICE_SECRET;

  if (!baseUrl || !secret) {
    throw new Error("Missing AI_SERVICE_URL or AI_SERVICE_SECRET");
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  const response = await fetch(`${baseUrl}${normalizedPath}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-ai-service-secret": secret,
    },
    body: JSON.stringify(body),
  });

  console.log("response", response);

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && "error" in payload
        ? String((payload as { error: unknown }).error)
        : `AI service request failed (${response.status})`;
    throw new AIServiceError(message, response.status, payload);
  }

  return payload as T;
};
