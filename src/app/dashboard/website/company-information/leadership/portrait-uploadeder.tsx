
"use client";

import { useRef, useState } from "react";

type PortraitUploaderProps = {
  executiveId: string;
  portraitUrl?: string | null;
  portraitFileName?: string | null;
  onUpdated: (url: string | null, fileName: string | null) => void;
};

export default function PortraitUploader({
  executiveId,
  portraitUrl,
  portraitFileName,
  onUpdated,
}: PortraitUploaderProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  async function uploadPortrait(file?: File) {
    if (!file) return;

    setLoading(true);
    setMessage("");
    setError(false);

    try {
      const formData = new FormData();
      formData.append("portrait", file);

      const response = await fetch(
        `/api/company-leadership/${executiveId}/portrait`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Portrait upload failed.");
      }

      onUpdated(
        result.portrait.publicUrl,
        result.portrait.fileName
      );

      setMessage("Portrait uploaded successfully.");
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error ? err.message : "Unable to upload portrait."
      );
    } finally {
      setLoading(false);

      if (fileInput.current) {
        fileInput.current.value = "";
      }
    }
  }

  async function removePortrait() {
    if (!window.confirm("Remove this executive portrait?")) return;

    setLoading(true);
    setMessage("");
    setError(false);

    try {
      const response = await fetch(
        `/api/company-leadership/${executiveId}/portrait`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Portrait removal failed.");
      }

      onUpdated(null, null);
      setMessage("Portrait removed successfully.");
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error ? err.message : "Unable to remove portrait."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="executive-portrait-uploader">
      <div className="executive-portrait-preview">
        {portraitUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={portraitUrl} alt="Executive portrait" />
        ) : (
          <div className="executive-portrait-placeholder">
            <span>VX</span>
            <small>No portrait uploaded</small>
          </div>
        )}
      </div>

      <div className="executive-portrait-controls">
        <strong>Executive Portrait</strong>

        <p>
          Upload a professional JPG, PNG or WEBP photograph.
          Maximum file size: 5 MB.
        </p>

        {portraitFileName && (
          <small className="executive-portrait-filename">
            Current file: {portraitFileName}
          </small>
        )}

        <input
          ref={fileInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          disabled={loading}
          onChange={(event) =>
            uploadPortrait(event.target.files?.[0])
          }
        />

        <div className="executive-portrait-actions">
          <button
            type="button"
            disabled={loading}
            onClick={() => fileInput.current?.click()}
          >
            {loading
              ? "Please wait..."
              : portraitUrl
                ? "Change Portrait"
                : "Upload Portrait"}
          </button>

          {portraitUrl && (
            <button
              type="button"
              className="executive-portrait-remove"
              disabled={loading}
              onClick={removePortrait}
            >
              Remove
            </button>
          )}
        </div>

        {message && (
          <small className={error ? "portrait-error" : "portrait-success"}>
            {message}
          </small>
        )}
      </div>
    </section>
  );
}
