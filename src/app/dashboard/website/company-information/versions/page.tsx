
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  History,
  RefreshCw,
  Save,
  Eye,
  RotateCcw,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

import "./versions.css";

type CompanyVersion = {
  id: string;
  company_record_id: string;
  version_number: number;
  change_summary: string | null;
  created_at: string;
  created_by: string | null;
};

type VersionSnapshot = Record<string, unknown>;

export default function CompanyVersionHistoryPage() {
  const [versions, setVersions] = useState<CompanyVersion[]>([]);
  const [selected, setSelected] = useState<CompanyVersion | null>(null);
  const [snapshot, setSnapshot] = useState<VersionSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [summary, setSummary] = useState("");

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
        throw new Error(
          result.message || "Unable to load version history."
        );
      }

      setVersions(
        Array.isArray(result.versions) ? result.versions : []
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load version history."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadVersions();
  }, [loadVersions]);

  const createBackup = async () => {
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        "/api/company-information/versions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            change_summary:
              summary.trim() || "Manual company information backup",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to create backup."
        );
      }

      setMessage(result.message);
      setSummary("");
      await loadVersions();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to create backup."
      );
    } finally {
      setSaving(false);
    }
  };

  const viewVersion = async (version: CompanyVersion) => {
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `/api/company-information/versions/${version.id}`,
        { cache: "no-store" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to view this version."
        );
      }

      setSelected(version);
      setSnapshot(result.version.snapshot || {});
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to view this version."
      );
    }
  };

  const restoreVersion = async (version: CompanyVersion) => {
    const confirmed = window.confirm(
      `Restore company information from Version ${version.version_number}?\n\nA safety backup of the current information will be created first.`
    );

    if (!confirmed) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `/api/company-information/versions/${version.id}`,
        { method: "POST" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to restore this version."
        );
      }

      setMessage(
        `${result.message} Safety backup: Version ${result.safety_backup_version}.`
      );

      setSelected(null);
      setSnapshot(null);
      await loadVersions();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to restore this version."
      );
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };
    
  return (
    <main className="vx-version-page">
      <header className="vx-version-header">
        <Link
          href="/dashboard/website/company-information"
          className="vx-version-back"
        >
          <ArrowLeft size={17} />
          Back to Company Information
        </Link>

        <div className="vx-version-heading">
          <div className="vx-version-icon">
            <History size={30} />
          </div>

          <div>
            <span>VANTAGE X GROUP LTD</span>
            <h1>Version History</h1>
            <p>
              Track, review and restore previous company
              information records.
            </p>
          </div>
        </div>
      </header>

      {message && (
        <div className="vx-version-alert success">
          <ShieldCheck size={18} />
          {message}
        </div>
      )}

      {error && (
        <div className="vx-version-alert error">
          {error}
        </div>
      )}

      <section className="vx-version-backup">
        <div>
          <span>DATA PROTECTION</span>
          <h2>Create a new backup</h2>
          <p>
            Save the current company information as a
            recoverable version before making major changes.
          </p>
        </div>

        <label className="vx-version-label">
          Backup description
          <input
            type="text"
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            placeholder="e.g. Company profile update"
            maxLength={500}
          />
        </label>

        <button
          type="button"
          className="vx-version-primary"
          onClick={() => void createBackup()}
          disabled={saving}
        >
          <Save size={17} />
          {saving ? "Processing..." : "Create Backup"}
        </button>
      </section>

      <section className="vx-version-list">
        <div className="vx-version-list-heading">
          <div>
            <span>ARCHIVE</span>
            <h2>Saved versions</h2>
            <p>
              {versions.length} saved version
              {versions.length === 1 ? "" : "s"}
            </p>
          </div>

          <button
            type="button"
            className="vx-version-refresh"
            onClick={() => void loadVersions()}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="vx-version-empty">
            Loading version history...
          </div>
        ) : versions.length === 0 ? (
          <div className="vx-version-empty">
            <History size={36} />
            <h3>No saved versions yet</h3>
            <p>
              Create your first backup to begin maintaining
              a company information history.
            </p>
          </div>
        ) : (
          <div className="vx-version-items">
           
            {versions.map((version) => (
              <article
                className="vx-version-card"
                key={version.id}
              >
                <div className="vx-version-number">
                  <History size={20} />
                  <strong>Version {version.version_number}</strong>
                </div>

                <div className="vx-version-details">
                  <h3>
                    {version.change_summary || "Company information backup"}
                  </h3>

                  <p>
                    <CalendarDays size={15} />
                    {formatDate(version.created_at)}
                  </p>
                </div>

                <div className="vx-version-actions">
                  <button
                    type="button"
                    className="vx-version-secondary"
                    onClick={() => void viewVersion(version)}
                  >
                    <Eye size={15} />
                    View
                  </button>

                  <button
                    type="button"
                    className="vx-version-restore"
                    onClick={() => void restoreVersion(version)}
                    disabled={saving}
                  >
                    <RotateCcw size={15} />
                    Restore
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {selected && snapshot && (
        <section className="vx-version-preview">
          <div className="vx-version-preview-heading">
            <div>
              <span>ARCHIVED RECORD</span>
              <h2>Version {selected.version_number} snapshot</h2>
              <p>{formatDate(selected.created_at)}</p>
            </div>

            <button
              type="button"
              className="vx-version-refresh"
              onClick={() => {
                setSelected(null);
                setSnapshot(null);
              }}
            >
              Close
            </button>
          </div>

          <div className="vx-version-snapshot">
            {Object.entries(snapshot).map(([key, value]) => (
              <div className="vx-snapshot-row" key={key}>
                <strong>
                  {key.replaceAll("_", " ")}
                </strong>
                <span>
                  {value === null || value === undefined
                    ? "—"
                    : typeof value === "object"
                      ? JSON.stringify(value)
                      : String(value)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
      
      <footer className="vx-version-footer">
        <strong>VANTAGE X GROUP LTD</strong>
        <span>Corporate Management Centre</span>
        <small>Building Value. Creating Opportunities.</small>
      </footer>
    </main>
  );
}
