import { useEffect, useState, type FormEvent } from "react";
import {
  createRenderJob,
  getRenderJob,
  isRenderBackendConfigured,
  type RenderJob,
  type RenderJobStatus,
  type RenderRequest,
} from "./renderApi";

const resolutions = [
  {
    value: "1080x1920",
    label: "Portrait · 1080 × 1920",
    width: 1080,
    height: 1920,
  },
  {
    value: "720x1280",
    label: "Portrait · 720 × 1280",
    width: 720,
    height: 1280,
  },
  {
    value: "1920x1080",
    label: "Landscape · 1920 × 1080",
    width: 1920,
    height: 1080,
  },
  {
    value: "1080x1080",
    label: "Square · 1080 × 1080",
    width: 1080,
    height: 1080,
  },
];

const frameRates = [24, 30, 60];

const statusLabels: Record<RenderJobStatus, string> = {
  queued: "Queued",
  processing: "Rendering",
  completed: "Complete",
  failed: "Failed",
};

function errorText(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "An unexpected error occurred.";
}

export const DashboardApp: React.FC = () => {
  const [sourceCode, setSourceCode] = useState("");
  const [narrationText, setNarrationText] = useState("");
  const [characterDialogue, setCharacterDialogue] = useState("");
  const [audioInstructions, setAudioInstructions] = useState("");
  const [resolution, setResolution] = useState(resolutions[0].value);
  const [fps, setFps] = useState(30);
  const [voiceLanguage, setVoiceLanguage] = useState("Filipino");
  const [job, setJob] = useState<RenderJob | null>(null);
  const [jobOutput, setJobOutput] = useState<RenderRequest["output"] | null>(
    null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [pollError, setPollError] = useState("");
  const [pollRetry, setPollRetry] = useState(0);

  const isJobActive = job?.status === "queued" || job?.status === "processing";
  const jobId = job?.id;
  const jobStatus = job?.status;
  const selectedResolution =
    resolutions.find((option) => option.value === resolution) ?? resolutions[0];
  const previewOutput = jobOutput ?? {
    width: selectedResolution.width,
    height: selectedResolution.height,
    fps,
  };

  useEffect(() => {
    if (!jobId || (jobStatus !== "queued" && jobStatus !== "processing")) {
      return;
    }

    const controller = new AbortController();
    let active = true;
    let timer: ReturnType<typeof setTimeout>;

    const poll = async () => {
      try {
        const latest = await getRenderJob(jobId, controller.signal);
        if (!active) {
          return;
        }

        setJob(latest);
        setPollError("");
        if (latest.status === "queued" || latest.status === "processing") {
          timer = setTimeout(() => void poll(), 1800);
        }
      } catch (error) {
        if (!active || controller.signal.aborted) {
          return;
        }
        setPollError(errorText(error));
      }
    };

    timer = setTimeout(() => void poll(), 1200);
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [jobId, jobStatus, pollRetry]);

  const handleRender = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    setPollError("");

    if (!isRenderBackendConfigured) {
      setSubmitError(
        "Rendering is not connected. Configure VITE_RENDER_API_URL to enable cloud rendering.",
      );
      return;
    }
    if (!sourceCode.trim()) {
      setSubmitError("Paste your animation code before starting a render.");
      return;
    }

    const request: RenderRequest = {
      sourceCode,
      audio: {
        narrationText,
        characterDialogue,
        instructions: audioInstructions,
        voiceLanguage,
      },
      output: {
        width: selectedResolution.width,
        height: selectedResolution.height,
        fps,
      },
    };

    setJob(null);
    setJobOutput(null);
    setIsSubmitting(true);
    try {
      const createdJob = await createRenderJob(request);
      setJobOutput(request.output);
      setJob(createdJob);
    } catch (error) {
      setSubmitError(errorText(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderDisabled =
    !isRenderBackendConfigured ||
    !sourceCode.trim() ||
    isSubmitting ||
    Boolean(isJobActive);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Horror Render Studio home">
          <span className="brand-mark" aria-hidden="true">
            HR
          </span>
          <span className="brand-copy">
            <strong>HORROR RENDER</strong>
            <span>STUDIO</span>
          </span>
        </a>
        <div
          className={`connection-pill ${isRenderBackendConfigured ? "is-configured" : ""}`}
          role="status"
        >
          <span className="status-dot" />
          {isRenderBackendConfigured
            ? "Backend URL configured"
            : "Backend not connected"}
        </div>
      </header>

      <main className="workspace">
        <section className="intro" aria-labelledby="page-title">
          <div className="eyebrow">
            <span className="eyebrow-line" />A CLOUD RENDER WORKSPACE
          </div>
          <div className="intro-row">
            <div>
              <h1 id="page-title">
                Make something
                <br />
                <span>that stays with you.</span>
              </h1>
              <p>
                Bring your animation code, shape the sound, and prepare a
                frame-perfect horror short.
              </p>
            </div>
            <div className="session-tag">
              <span className="session-orb" />
              NEW RENDER SESSION
            </div>
          </div>
        </section>

        <div className="studio-grid">
          <form className="creation-panel panel" onSubmit={handleRender}>
            <div className="panel-heading">
              <div>
                <span className="section-index">01 / COMPOSE</span>
                <h2>Animation source</h2>
              </div>
              <span className="language-chip">REACT · REMOTION · THREE.JS</span>
            </div>

            <label className="field-label" htmlFor="source-code">
              Paste generated code
              <span className="field-note">Complete scene or composition</span>
            </label>
            <div className="editor-shell">
              <div className="editor-toolbar">
                <div className="window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span>animation.tsx</span>
                <span className="editor-language">TSX</span>
              </div>
              <textarea
                id="source-code"
                className="code-editor"
                value={sourceCode}
                onChange={(event) => setSourceCode(event.target.value)}
                placeholder={`import { AbsoluteFill, useCurrentFrame } from "remotion";\n\n// Paste your complete Remotion scene here.\n// Three.js-based components are welcome too.`}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                aria-describedby="code-help"
              />
              <div className="editor-footer">
                <span id="code-help">
                  Code is sent to your configured render backend only.
                </span>
                <span>{sourceCode.length.toLocaleString()} chars</span>
              </div>
            </div>

            <div className="section-divider">
              <span className="section-index">02 / SOUND</span>
              <span>Audio direction</span>
            </div>
            <div className="audio-fields">
              <div className="field-group">
                <label className="field-label" htmlFor="narration">
                  Narration text
                  <span className="field-note">Voiceover / narration</span>
                </label>
                <textarea
                  id="narration"
                  className="text-field"
                  value={narrationText}
                  onChange={(event) => setNarrationText(event.target.value)}
                  placeholder="Type the words your narrator will speak..."
                  rows={3}
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="dialogue">
                  Character dialogue
                  <span className="field-note">
                    Optional · speaker labels help
                  </span>
                </label>
                <textarea
                  id="dialogue"
                  className="text-field"
                  value={characterDialogue}
                  onChange={(event) => setCharacterDialogue(event.target.value)}
                  placeholder={
                    "Lola: Huwag kang titingin sa bintana.\nBata: Bakit po?"
                  }
                  rows={3}
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="audio-instructions">
                  Audio instructions
                  <span className="field-note">
                    Mood, pacing, ambience, SFX
                  </span>
                </label>
                <textarea
                  id="audio-instructions"
                  className="text-field"
                  value={audioInstructions}
                  onChange={(event) => setAudioInstructions(event.target.value)}
                  placeholder="e.g. Distant rain, soft bamboo creaks, restrained suspense..."
                  rows={3}
                />
              </div>
            </div>

            <div className="section-divider settings-divider">
              <span className="section-index">03 / OUTPUT</span>
              <span>Render settings</span>
            </div>
            <div className="settings-grid">
              <div className="field-group">
                <label className="field-label" htmlFor="resolution">
                  Resolution
                </label>
                <select
                  id="resolution"
                  className="select-field"
                  value={resolution}
                  onChange={(event) => setResolution(event.target.value)}
                >
                  {resolutions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="fps">
                  Frame rate
                </label>
                <select
                  id="fps"
                  className="select-field"
                  value={fps}
                  onChange={(event) => setFps(Number(event.target.value))}
                >
                  {frameRates.map((rate) => (
                    <option key={rate} value={rate}>
                      {rate} fps
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group language-field">
                <label className="field-label" htmlFor="voice-language">
                  Voice language
                </label>
                <select
                  id="voice-language"
                  className="select-field"
                  value={voiceLanguage}
                  onChange={(event) => setVoiceLanguage(event.target.value)}
                >
                  <option value="Filipino">Filipino / Tagalog</option>
                  <option value="English">English</option>
                  <option value="Filipino-English">Filipino + English</option>
                </select>
              </div>
            </div>

            <div className="submit-area">
              {!isRenderBackendConfigured && (
                <p className="backend-notice" role="status">
                  <span aria-hidden="true">!</span>
                  Cloud rendering is not connected. Set{" "}
                  <code>VITE_RENDER_API_URL</code> after deploying a compatible
                  backend.
                </p>
              )}
              {submitError && (
                <p className="error-message" role="alert">
                  {submitError}
                </p>
              )}
              <button
                className="render-button"
                type="submit"
                disabled={renderDisabled}
              >
                <span>{isSubmitting ? "Submitting job…" : "Render MP4"}</span>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    d="M4 10h11m-4-4 4 4-4 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <p className="submit-caption">
                {isRenderBackendConfigured
                  ? "Your backend handles rendering, audio generation, and delivery."
                  : "No render will be started until a backend is connected."}
              </p>
            </div>
          </form>

          <aside className="render-column" aria-label="Render output">
            <section className="panel preview-panel">
              <div className="panel-heading preview-heading">
                <div>
                  <span className="section-index">04 / REVIEW</span>
                  <h2>Render preview</h2>
                </div>
                {job && (
                  <span className={`job-status status-${job.status}`}>
                    <span className="status-dot" />
                    {statusLabels[job.status]}
                  </span>
                )}
              </div>

              <div className="preview-stage">
                {job?.status === "completed" && job.videoUrl ? (
                  // eslint-disable-next-line @remotion/warn-native-media-tag -- This previews a finished MP4 outside a Remotion timeline.
                  <video
                    className="rendered-video"
                    src={job.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label="Rendered horror animation preview"
                  />
                ) : (
                  <div className="preview-placeholder">
                    <div className="placeholder-moon" />
                    <div className="placeholder-window">
                      <span className="placeholder-figure" />
                      <span className="placeholder-lamp" />
                    </div>
                    <div className="preview-overlay">
                      <span className="preview-kicker">
                        {job?.status === "failed"
                          ? "RENDER FAILED"
                          : isJobActive
                            ? "RENDER IN PROGRESS"
                            : "PREVIEW"}
                      </span>
                      <strong>
                        {isJobActive
                          ? job.message || "The scene is being rendered."
                          : job?.status === "failed"
                            ? job.error ||
                              job.message ||
                              "The backend could not complete this job."
                            : "Your scene will appear here"}
                      </strong>
                      <span>
                        {isJobActive
                          ? "Preview becomes available when the MP4 is ready."
                          : "No video has been rendered yet."}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {job && (
                <div className="job-progress" aria-live="polite">
                  <div className="progress-copy">
                    <span>
                      {job.status === "failed"
                        ? "Render stopped"
                        : job.status === "completed"
                          ? "Render complete"
                          : job.message || "Progress reported by backend"}
                    </span>
                    <span>{Math.round(job.progress)}%</span>
                  </div>
                  <progress
                    className={`progress-bar ${job.status === "failed" ? "progress-failed" : ""}`}
                    max={100}
                    value={job.progress}
                    aria-label={`Render progress: ${Math.round(job.progress)} percent`}
                  />
                  <span className="job-id">JOB · {job.id}</span>
                  {job.status === "failed" && job.error && (
                    <p className="error-message" role="alert">
                      {job.error}
                    </p>
                  )}
                  {pollError && (
                    <div className="poll-error" role="alert">
                      <span>{pollError}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setPollError("");
                          setPollRetry((attempt) => attempt + 1);
                        }}
                      >
                        Retry status check
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="output-details">
                <div>
                  <span className="detail-label">FORMAT</span>
                  <strong>MP4 · H.264</strong>
                </div>
                <div>
                  <span className="detail-label">FRAME SIZE</span>
                  <strong>
                    {previewOutput.width} × {previewOutput.height}
                  </strong>
                </div>
                <div>
                  <span className="detail-label">FRAME RATE</span>
                  <strong>{previewOutput.fps} fps</strong>
                </div>
              </div>

              {job?.status === "completed" && job.videoUrl ? (
                <a
                  className="download-button"
                  href={job.videoUrl}
                  download="horror-render.mp4"
                >
                  Download MP4
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path
                      d="M10 3v9m-4-3 4 4 4-4M4 15v2h12v-2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ) : (
                <button
                  className="download-button is-unavailable"
                  type="button"
                  disabled
                >
                  MP4 download appears after a successful render
                </button>
              )}
            </section>

            <div className="safety-note">
              <span className="safety-icon" aria-hidden="true">
                ↗
              </span>
              <p>
                Pasted code is treated as source text here. Execution and audio
                generation belong in your isolated render backend.
              </p>
            </div>
          </aside>
        </div>

        <footer className="page-footer">
          <span>HORROR RENDER STUDIO</span>
          <span>Remotion frontend · cloud rendering backend required</span>
        </footer>
      </main>
    </div>
  );
};
