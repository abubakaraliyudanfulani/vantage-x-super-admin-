
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  History,
  RefreshCw,
  Save,
  Eye,
  X,
  ShieldCheck,
  Clock3,
  FileClock,
} from "lucide-react";

type CompanyVersion = {
  id: string;
  company_record_id: string;
  version_number: number;
  change_summary: string | null;
  created_at: string;
  created_by: string | null;
};

type VersionSnapshot = {
  [key: string]: unknown;
};

export default function CompanyInformationVersionsPage() {
  const [versions, setVersions] = useState<CompanyVersion[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [summary, setSummary] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<CompanyVersion | null>(null);
  const [snapshot, setSnapshot] = useState<VersionSnapshot | null>(null);
  const [snapshotLoading, setSnapshotLoading] = useState(false);

  const loadVersions = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "/api/company-information/versions",
        { cache: "no-store" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load version history.");
      }

      setVersions(Array.isArray(result.versions) ? result.versions : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load version history."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadVersions();
  }, [loadVersions]);

  async function createBackup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        "/api/company-information/versions",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            change_summary:
              summary.trim() || "Manual company information backup",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to create backup.");
      }

      setSummary("");
      setMessage(
        `Version ${result.version.version_number} saved successfully.`
      );

      await loadVersions();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create backup."
      );
    } finally {
      setSaving(false);
    }
  }

  async function inspectVersion(version: CompanyVersion) {
    setSelected(version);
    setSnapshot(null);
    setSnapshotLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/company-information/versions/${version.id}`,
        { cache: "no-store" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to inspect this version.");
      }

      setSnapshot(result.version.snapshot);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to inspect this version."
      );
    } finally {
      setSnapshotLoading(false);
    }
  }

  function displayValue(value: unknown) {
    if (value === null || value === undefined || value === "") {
      return "Not provided";
    }

    if (typeof value === "object") {
      return JSON.stringify(value, null, 2);
    }

    return String(value);
  }

  function fieldLabel(key: string) {
    return key
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  const fields = [
    "name",
    "division",
    "tagline",
    "founder",
    "location",
    "email",
    "phone",
    "website",
    "overview",
    "mission",
    "vision",
    "values",
    "publication_status",
  ];

  return (
    <main className="company-versions-workspace">
      <header className="company-versions-topbar">
        <Link
          href="/dashboard/website/company-information"
          className="company-versions-back"
        >
          <ArrowLeft size={17} />
          Company Information
        </Link>

        <span>VANTAGE X CORPORATE RECORDS</span>
      </header>

      <section className="company-versions-hero">
        <div className="company-versions-hero-icon">
          <History size={28} />
        </div>

        <div>
          <p>RECORD PROTECTION & ACCOUNTABILITY</p>
          <h1>Version History</h1>
          <span>
            Preserve and review previous snapshots of your corporate
            information.
          </span>
        </div>
      </section>

      {message && (
        <div className="company-versions-success">{message}</div>
      )}

      {error && (
        <div className="company-versions-error">{error}</div>
      )}

      <section className="company-versions-summary">
        <article>
          <FileClock size={21} />
          <div>
            <span>Saved versions</span>
            <strong>{versions.length}</strong>
          </div>
        </article>

        <article>
          <ShieldCheck size={21} />
          <div>
            <span>Record protected</span>
            <strong>Manual backups</strong>
          </div>
        </article>

        <article>
          <Clock3 size={21} />
          <div>
            <span>Latest backup</span>
            <strong>
              {versions.length
                ? new Date(versions[0].created_at).toLocaleDateString()
                : "Not yet saved"}
            </strong>
          </div>
        </article>
      </section>

      <section className="company-versions-backup-panel">
        <div>
          <h2>Create a New Backup</h2>
          <p>
            Save a snapshot of the current company information before making
            significant changes.
          </p>
        </div>

        <form onSubmit={createBackup}>
          <input
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            maxLength={500}
            placeholder="Describe this backup (optional)"
          />

          <button type="submit" disabled={saving}>
            <Save size={17} />
            {saving ? "Saving..." : "Create Backup"}
          </button>
        </form>
      </section>

      <section className="company-versions-history-panel">
        <div className="company-versions-heading">
          <div>
            <h2>Saved Corporate Versions</h2>
            <p>Review the snapshots stored in your corporate records.</p>
          </div>

          <button onClick={() => void loadVersions()} disabled={loading}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="company-versions-empty">
            Loading version history...
          </div>
        ) : versions.length === 0 ? (
          <div className="company-versions-empty">
            <History size={36} />
            <h3>No backups created yet</h3>
            <p>
              Create your first company information backup using the form
              above.
            </p>
          </div>
        ) : (
          <div className="company-versions-list">
            {versions.map((version) => (
              <article
                className="company-version-record"
                key={version.id}
              >
                <div className="company-version-number">
                  V{String(version.version_number).padStart(3, "0")}
                </div>

                <div className="company-version-details">
                  <h3>Company Information — Version {version.version_number}</h3>
                  <p>
                    {version.change_summary ||
                      "Manual company information backup"}
                  </p>
                  <small>
                    {new Date(version.created_at).toLocaleString()}
                  </small>
                </div>

                <button
                  onClick={() => void inspectVersion(version)}
                  className="company-version-view"
                >
                  <Eye size={16} />
                  Inspect
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="company-versions-notice">
        These are historical snapshots for review. Restoring a version is not
        yet enabled. Backups are created manually, not automatically.
      </p>

      {selected && (
        <div
          className="company-version-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <section
            className="company-version-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <header>
              <div>
                <span>HISTORICAL CORPORATE RECORD</span>
                <h2>Version {selected.version_number}</h2>
                <p>{selected.change_summary || "Manual backup"}</p>
              </div>

              <button
                onClick={() => setSelected(null)}
                aria-label="Close version details"
              >
                <X size={20} />
              </button>
            </header>

            {snapshotLoading ? (
              <div className="company-versions-empty">
                Loading snapshot...
              </div>
            ) : snapshot ? (
              <div className="company-version-snapshot">
                {fields.map((field) => (
                  <article key={field}>
                    <span>{fieldLabel(field)}</span>
                    <p>{displayValue(snapshot[field])}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="company-versions-empty">
                No snapshot data is available.
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
