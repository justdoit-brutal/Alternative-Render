export type RenderJobStatus = "queued" | "processing" | "completed" | "failed";

export type RenderRequest = {
  sourceCode: string;
  audio: {
    narrationText: string;
    characterDialogue: string;
    instructions: string;
    voiceLanguage: string;
  };
  output: {
    width: number;
    height: number;
    fps: number;
  };
};

export type RenderJob = {
  id: string;
  status: RenderJobStatus;
  progress: number;
  message?: string;
  videoUrl?: string;
  error?: string;
};

const apiBaseUrl = import.meta.env.VITE_RENDER_API_URL?.trim().replace(
  /\/+$/,
  "",
);

export const isRenderBackendConfigured = Boolean(apiBaseUrl);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRenderJobStatus(value: unknown): value is RenderJobStatus {
  return (
    value === "queued" ||
    value === "processing" ||
    value === "completed" ||
    value === "failed"
  );
}

function parseRenderJob(value: unknown): RenderJob {
  if (!isRecord(value)) {
    throw new Error("Render backend returned an invalid job response.");
  }

  const { id, status, progress, message, videoUrl, error } = value;

  if (typeof id !== "string" || id.length === 0) {
    throw new Error("Render backend response is missing a job ID.");
  }
  if (!isRenderJobStatus(status)) {
    throw new Error(
      "Render backend response contains an unsupported job status.",
    );
  }
  if (
    typeof progress !== "number" ||
    !Number.isFinite(progress) ||
    progress < 0 ||
    progress > 100
  ) {
    throw new Error(
      "Render backend response must include progress from 0 to 100.",
    );
  }
  if (message !== undefined && typeof message !== "string") {
    throw new Error(
      "Render backend response contains an invalid status message.",
    );
  }
  if (videoUrl !== undefined && typeof videoUrl !== "string") {
    throw new Error("Render backend response contains an invalid video URL.");
  }
  if (error !== undefined && typeof error !== "string") {
    throw new Error(
      "Render backend response contains an invalid error message.",
    );
  }
  if (status === "completed" && (typeof videoUrl !== "string" || !videoUrl)) {
    throw new Error(
      "Render backend marked the job complete without a video URL.",
    );
  }

  return {
    id,
    status,
    progress,
    ...(message === undefined ? {} : { message }),
    ...(videoUrl === undefined ? {} : { videoUrl }),
    ...(error === undefined ? {} : { error }),
  };
}

function getErrorMessage(body: string): string {
  if (!body) {
    return "";
  }

  try {
    const parsed: unknown = JSON.parse(body);
    if (isRecord(parsed)) {
      if (typeof parsed.error === "string") {
        return parsed.error;
      }
      if (typeof parsed.message === "string") {
        return parsed.message;
      }
    }
  } catch {
    return body;
  }

  return body;
}

async function requestJson(
  path: string,
  init: RequestInit,
  signal?: AbortSignal,
): Promise<unknown> {
  if (!apiBaseUrl) {
    throw new Error(
      "Rendering is unavailable until VITE_RENDER_API_URL is configured.",
    );
  }

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...init,
      credentials: "include",
      signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw error;
    }
    const detail = error instanceof Error ? ` ${error.message}` : "";
    throw new Error(`Could not reach the render backend.${detail}`);
  }

  const body = await response.text();
  if (!response.ok) {
    const detail = getErrorMessage(body);
    throw new Error(
      detail || `Render backend returned HTTP ${response.status}.`,
    );
  }

  try {
    return JSON.parse(body) as unknown;
  } catch {
    throw new Error("Render backend returned invalid JSON.");
  }
}

export async function createRenderJob(
  request: RenderRequest,
): Promise<RenderJob> {
  const result = await requestJson("/jobs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  return parseRenderJob(result);
}

export async function getRenderJob(
  jobId: string,
  signal?: AbortSignal,
): Promise<RenderJob> {
  const result = await requestJson(
    `/jobs/${encodeURIComponent(jobId)}`,
    { method: "GET" },
    signal,
  );
  return parseRenderJob(result);
}
