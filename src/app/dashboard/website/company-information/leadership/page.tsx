
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Search,
  RefreshCw,
  Users,
  Pencil,
  Trash2,
  X,
  Save,
  Star,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Archive,
} from "lucide-react";

type PublicationStatus = "draft" | "published" | "archived";

type Executive = {
  id: string;
  full_name: string;
  position: string;
  biography: string | null;
  email: string | null;
  display_order: number;
  is_featured: boolean;
  publication_status: PublicationStatus;
  created_at: string;
  updated_at: string;
};

type ExecutiveForm = {
  full_name: string;
  position: string;
  biography: string;
  email: string;
  display_order: string;
  is_featured: boolean;
  publication_status: PublicationStatus;
};

const emptyForm: ExecutiveForm = {
  full_name: "",
  position: "",
  biography: "",
  email: "",
  display_order: "0",
  is_featured: false,
  publication_status: "draft",
};

export default function LeadershipManagementPage() {
  const [executives, setExecutives] = useState<Executive[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ExecutiveForm>(emptyForm);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadExecutives = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        search,
        status,
        page: String(page),
        limit: "10",
      });

      const response = await fetch(
        `/api/company-leadership?${params.toString()}`,
        { cache: "no-store" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to load leadership records.");
      }

      const records =
        result.executives ??
        result.members ??
        result.leadership ??
        result.records ??
        result.data ??
        [];

      setExecutives(Array.isArray(records) ? records : []);
      setTotal(Number(result.total ?? records.length));
      setTotalPages(Math.max(1, Number(result.totalPages ?? 1)));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load leadership records."
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, page]);

  useEffect(() => {
    void loadExecutives();
  }, [loadExecutives]);

  function openNewForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setMessage("");
    setShowForm(true);
  }

  function openEditForm(executive: Executive) {
    setEditingId(executive.id);
    setForm({
      full_name: executive.full_name || "",
      position: executive.position || "",
      biography: executive.biography || "",
      email: executive.email || "",
      display_order: String(executive.display_order ?? 0),
      is_featured: executive.is_featured ?? false,
      publication_status: executive.publication_status || "draft",
    });
    setError("");
    setMessage("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  async function saveExecutive() {
    if (!form.full_name.trim() || !form.position.trim()) {
      setError("Full name and position are required.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const payload = {
        full_name: form.full_name.trim(),
        position: form.position.trim(),
        biography: form.biography.trim(),
        email: form.email.trim(),
        display_order: Number(form.display_order) || 0,
        is_featured: form.is_featured,
        publication_status: form.publication_status,
      };

      const response = await fetch(
        editingId
          ? `/api/company-leadership/${editingId}`
          : "/api/company-leadership",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to save this executive.");
      }

      setMessage(
        editingId
          ? "Leadership record updated successfully."
          : "Executive added successfully."
      );

      closeForm();
      await loadExecutives();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save this executive."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteExecutive(executive: Executive) {
    const confirmed = window.confirm(
      `Delete the leadership record for ${executive.full_name}? This action cannot be undone.`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `/api/company-leadership/${executive.id}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to delete this record.");
      }

      setMessage("Leadership record deleted.");
      await loadExecutives();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete this record."
      );
    }
  }

  function updateForm<K extends keyof ExecutiveForm>(
    field: K,
    value: ExecutiveForm[K]
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function statusClass(value: PublicationStatus) {
    return `leadership-status leadership-status-${value}`;
  }

  return (
    <main className="leadership-workspace">
      <header className="leadership-topbar">
        <Link
          href="/dashboard/website/company-information"
          className="leadership-back-link"
        >
          <ArrowLeft size={17} />
          Company Information
        </Link>

        <span className="leadership-topbar-label">
          VANTAGE X GROUP LTD
        </span>
      </header>

      <section className="leadership-hero">
        <div className="leadership-hero-icon">
          <Users size={30} />
        </div>

        <div className="leadership-hero-copy">
          <span className="leadership-eyebrow">CORPORATE PROFILE</span>
          <h1>Leadership Management</h1>
          <p>
            Manage the executives and leadership team represented in the
            VANTAGE X corporate profile.
          </p>
        </div>

        <button
          type="button"
          className="leadership-primary-button"
          onClick={openNewForm}
        >
          <Plus size={18} />
          Add Executive
        </button>
      </section>

      <section className="leadership-notice">
        <AlertCircle size={19} />
        <p>
          Leadership records are managed here. Public website publishing and
          executive portrait integration will be connected in a later stage.
        </p>
      </section>

      {error && (
        <div className="leadership-message leadership-error">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {message && (
        <div className="leadership-message leadership-success">
          <CheckCircle2 size={18} />
          {message}
        </div>
      )}

      <section className="leadership-stats">
        <div className="leadership-stat-card">
          <Users size={22} />
          <div>
            <span>Total records</span>
            <strong>{total}</strong>
          </div>
        </div>

        <div className="leadership-stat-card">
          <Star size={22} />
          <div>
            <span>Featured on profile</span>
            <strong>
              {executives.filter((item) => item.is_featured).length}
            </strong>
          </div>
        </div>
      </section>

      <section className="leadership-management-panel">
        <div className="leadership-panel-heading">
          <div>
            <h2>Executive Directory</h2>
            <p>View and manage corporate leadership records.</p>
          </div>

          <button
            type="button"
            className="leadership-refresh-button"
            onClick={() => void loadExecutives()}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="leadership-filters">
          <div className="leadership-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search by name, position or email..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            aria-label="Filter by publication status"
          >
            <option value="all">All statuses</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        {loading ? (
          <div className="leadership-empty-state">
            <RefreshCw size={25} className="leadership-loading-icon" />
            <p>Loading leadership records...</p>
          </div>
        ) : executives.length === 0 ? (
          <div className="leadership-empty-state">
            <Users size={34} />
            <h3>No leadership records found</h3>
            <p>
              Add your first executive or adjust your search and filters.
            </p>
            <button
              type="button"
              className="leadership-primary-button"
              onClick={openNewForm}
            >
              <Plus size={17} />
              Add First Executive
            </button>
          </div>
        ) : (
          <div className="leadership-record-list">
            {executives.map((executive) => (
              <article className="leadership-record" key={executive.id}>
                <div className="leadership-avatar-placeholder">
                  {executive.full_name
                    .split(" ")
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((part) => part[0]?.toUpperCase())
                    .join("")}
                </div>

                <div className="leadership-record-details">
                  <div className="leadership-record-name">
                    <h3>{executive.full_name}</h3>
                    {executive.is_featured && (
                      <span className="leadership-featured">
                        <Star size={13} />
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="leadership-position">
                    {executive.position}
                  </p>

                  <p className="leadership-record-email">
                    {executive.email || "No email provided"}
                  </p>

                  <span className={statusClass(executive.publication_status)}>
                    {executive.publication_status}
                  </span>
                </div>

                <div className="leadership-record-actions">
                  <button
                    type="button"
                    onClick={() => openEditForm(executive)}
                    aria-label={`Edit ${executive.full_name}`}
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  {executive.publication_status !== "published" && (
                    <button
                      type="button"
                      className="leadership-delete-action"
                      onClick={() => void deleteExecutive(executive)}
                      aria-label={`Delete ${executive.full_name}`}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="leadership-pagination">
          <span>
            Page {page} of {totalPages}
          </span>

          <div>
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page <= 1 || loading}
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              disabled={page >= totalPages || loading}
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {showForm && (
        <div className="leadership-modal-backdrop">
          <section
            className="leadership-form-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="leadership-form-title"
          >
            <div className="leadership-form-heading">
              <div>
                <span className="leadership-eyebrow">
                  CORPORATE LEADERSHIP
                </span>
                <h2 id="leadership-form-title">
                  {editingId ? "Edit Executive" : "Add Executive"}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeForm}
                className="leadership-close-button"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <div className="leadership-form-body">
              <label>
                Full name *
                <input
                  type="text"
                  value={form.full_name}
                  onChange={(event) =>
                    updateForm("full_name", event.target.value)
                  }
                  placeholder="Enter executive's full name"
                  required
                />
              </label>

              <label>
                Position / Job title *
                <input
                  type="text"
                  value={form.position}
                  onChange={(event) =>
                    updateForm("position", event.target.value)
                  }
                  placeholder="e.g. Founder and Chief Executive Officer"
                  required
                />
              </label>

              <label>
                Professional email
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    updateForm("email", event.target.value)
                  }
                  placeholder="name@example.com"
                />
              </label>

              <label>
                Biography
                <textarea
                  rows={5}
                  value={form.biography}
                  onChange={(event) =>
                    updateForm("biography", event.target.value)
                  }
                  placeholder="Write a professional executive biography..."
                />
              </label>

              <div className="leadership-form-grid">
                <label>
                  Display order
                  <input
                    type="number"
                    min="0"
                    value={form.display_order}
                    onChange={(event) =>
                      updateForm("display_order", event.target.value)
                    }
                  />
                </label>

                <label>
                  Record status
                  <select
                    value={form.publication_status}
                    onChange={(event) =>
                      updateForm(
                        "publication_status",
                        event.target.value as PublicationStatus
                      )
                    }
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </label>
              </div>

              <label className="leadership-featured-toggle">
                <input
                  type="checkbox"
                  checked={form.is_featured}
                  onChange={(event) =>
                    updateForm("is_featured", event.target.checked)
                  }
                />
                <span>
                  <strong>Feature this executive</strong>
                  <small>
                    Mark this person as a featured member of the leadership
                    team.
                  </small>
                </span>
              </label>

              <div className="leadership-portrait-note">
                <AlertCircle size={17} />
                Executive portrait upload will be connected to the Corporate
                Assets Library in a later stage.
              </div>

              {error && (
                <div className="leadership-message leadership-error">
                  <AlertCircle size={17} />
                  {error}
                </div>
              )}
            </div>

            <div className="leadership-form-footer">
              <button
                type="button"
                className="leadership-cancel-button"
                onClick={closeForm}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="button"
                className="leadership-primary-button"
                onClick={() => void saveExecutive()}
                disabled={saving}
              >
                <Save size={17} />
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "Add Executive"}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
                    
