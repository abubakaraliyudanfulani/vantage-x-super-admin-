
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  Save,
  Layers3,
  BriefcaseBusiness,
  Wrench,
  Building,
} from "lucide-react";

type Department = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  department_type: string;
  display_order: number;
  is_active: boolean;
  publication_status: "draft" | "published" | "archived";
  created_at: string;
};

const TYPES = [
  { value: "department", label: "Department" },
  { value: "business_division", label: "Business Division" },
  { value: "service", label: "Service" },
  { value: "subsidiary", label: "Subsidiary" },
];

const EMPTY_FORM = {
  name: "",
  description: "",
  department_type: "department",
  display_order: "0",
};

export default function DepartmentsManagementPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [type, setType] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Department | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadDepartments = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (status !== "all") params.set("status", status);
      if (type !== "all") params.set("type", type);

      const response = await fetch(
        `/api/company-departments?${params.toString()}`,
        { cache: "no-store" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load departments.");
      }

      setDepartments(
        Array.isArray(result.departments) ? result.departments : []
      );
      setTotal(Number(result.total ?? 0));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load departments."
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, type]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadDepartments();
    }, 250);

    return () => clearTimeout(timer);
  }, [loadDepartments]);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setMessage("");
    setError("");
    setModalOpen(true);
  }

  function openEdit(department: Department) {
    setEditing(department);
    setForm({
      name: department.name,
      description: department.description || "",
      department_type: department.department_type,
      display_order: String(department.display_order),
    });
    setMessage("");
    setError("");
    setModalOpen(true);
  }

  async function saveDepartment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    const payload = {
      name: form.name.trim(),
      description: form.description.trim() || null,
      department_type: form.department_type,
      display_order: Number(form.display_order),
    };

    try {
      const response = await fetch(
        editing
          ? `/api/company-departments/${editing.id}`
          : "/api/company-departments",
        {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save department.");
      }

      setModalOpen(false);
      setMessage(
        editing
          ? "Department updated successfully."
          : "Department created successfully."
      );
      await loadDepartments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save department."
      );
    } finally {
      setSaving(false);
    }
  }

  async function updateDepartment(
    department: Department,
    updates: Record<string, unknown>
  ) {
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `/api/company-departments/${department.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to update department.");
      }

      setMessage(result.message || "Department updated.");
      await loadDepartments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update department."
      );
    }
  }

  async function deleteDepartment(department: Department) {
    if (
      !window.confirm(
        `Delete "${department.name}"? This action cannot be undone.`
      )
    ) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `/api/company-departments/${department.id}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete department.");
      }

      setMessage("Department deleted successfully.");
      await loadDepartments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete department."
      );
    }
  }

  const draftCount = departments.filter(
    (item) => item.publication_status === "draft"
  ).length;

  const publishedCount = departments.filter(
    (item) => item.publication_status === "published"
  ).length;

  const archivedCount = departments.filter(
    (item) => item.publication_status === "archived"
  ).length;

  function typeLabel(value: string) {
    return TYPES.find((item) => item.value === value)?.label || value;
  }

  function typeIcon(value: string) {
    if (value === "business_division") return BriefcaseBusiness;
    if (value === "service") return Wrench;
    if (value === "subsidiary") return Building;
    return Layers3;
  }

  return (
    <main className="departments-workspace">
      <header className="departments-topbar">
        <Link
          href="/dashboard/website/company-information"
          className="departments-back-link"
        >
          <ArrowLeft size={17} />
          Company Information
        </Link>

        <span className="departments-topbar-label">
          VANTAGE X CORPORATE MANAGEMENT
        </span>
      </header>

      <section className="departments-hero">
        <div className="departments-hero-icon">
          <Building2 size={28} />
        </div>

        <div>
          <p className="departments-eyebrow">CORPORATE STRUCTURE</p>
          <h1>Departments & Business Divisions</h1>
          <p>
            Organise and manage the departments, services, business divisions
            and subsidiaries of VANTAGE X GROUP LTD.
          </p>
        </div>

        <button
          className="departments-primary-button"
          onClick={openCreate}
        >
          <Plus size={18} />
          Add New
        </button>
      </section>

      {message && (
        <div className="departments-success-message">{message}</div>
      )}

      {error && (
        <div className="departments-error-message">{error}</div>
      )}

      <section className="departments-stats">
        <article>
          <span>Total matching records</span>
          <strong>{total}</strong>
        </article>
        <article>
          <span>Drafts on this page</span>
          <strong>{draftCount}</strong>
        </article>
        <article>
          <span>Published on this page</span>
          <strong>{publishedCount}</strong>
        </article>
        <article>
          <span>Archived on this page</span>
          <strong>{archivedCount}</strong>
        </article>
      </section>

      <section className="departments-management-panel">
        <div className="departments-panel-heading">
          <div>
            <h2>Corporate Directory</h2>
            <p>Manage your organisation's structure and business units.</p>
          </div>

          <button
            className="departments-refresh-button"
            onClick={() => void loadDepartments()}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="departments-filters">
          <div className="departments-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search departments..."
            />
          </div>

          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            aria-label="Filter by type"
          >
            <option value="all">All types</option>
            {TYPES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        {loading ? (
          <div className="departments-empty-state">
            <RefreshCw className="departments-loading-icon" size={25} />
            <p>Loading corporate departments...</p>
          </div>
        ) : departments.length === 0 ? (
          <div className="departments-empty-state">
            <Building2 size={36} />
            <h3>No departments found</h3>
            <p>
              Add your first department, business division, service or
              subsidiary to begin building your corporate directory.
            </p>
            <button
              className="departments-primary-button"
              onClick={openCreate}
            >
              <Plus size={17} />
              Create Department
            </button>
          </div>
        ) : (
          <div className="departments-record-list">
            {departments.map((department) => {
              const Icon = typeIcon(department.department_type);

              return (
                <article
                  className="departments-record"
                  key={department.id}
                >
                  <div className="departments-record-icon">
                    <Icon size={22} />
                  </div>

                  <div className="departments-record-main">
                    <h3>{department.name}</h3>
                    <span>{typeLabel(department.department_type)}</span>
                    <p>
                      {department.description ||
                        "No description has been added."}
                    </p>
                    <small>
                      /{department.slug} · Display order:{" "}
                      {department.display_order}
                    </small>
                  </div>

                  <div className="departments-record-controls">
                    <span
                      className={`departments-status status-${department.publication_status}`}
                    >
                      {department.publication_status}
                    </span>

                    <span
                      className={
                        department.is_active
                          ? "departments-active"
                          : "departments-inactive"
                      }
                    >
                      {department.is_active ? "Active" : "Inactive"}
                    </span>

                    <div className="departments-actions">
                      <button
                        onClick={() => openEdit(department)}
                        title="Edit department"
                        aria-label="Edit department"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() =>
                          void updateDepartment(department, {
                            is_active: !department.is_active,
                          })
                        }
                        title={
                          department.is_active
                            ? "Deactivate department"
                            : "Activate department"
                        }
                      >
                        {department.is_active ? "Deactivate" : "Activate"}
                      </button>

                      {department.publication_status !== "published" && (
                        <button
                          onClick={() => void deleteDepartment(department)}
                          title="Delete department"
                          aria-label="Delete department"
                          className="departments-delete-action"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>

                    <select
                      aria-label={`Publication status for ${department.name}`}
                      value={department.publication_status}
                      onChange={(event) =>
                        void updateDepartment(department, {
                          publication_status: event.target.value,
                        })
                      }
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="departments-footnote">
          Publication status is currently stored in the Super Admin database.
          Public corporate website publishing integration is a separate step.
        </p>
      </section>

      {modalOpen && (
        <div
          className="departments-modal-backdrop"
          onClick={() => !saving && setModalOpen(false)}
        >
          <section
            className="departments-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="departments-modal-heading">
              <div>
                <p className="departments-eyebrow">CORPORATE DIRECTORY</p>
                <h2>
                  {editing ? "Edit Department" : "Add New Department"}
                </h2>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                disabled={saving}
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveDepartment}>
              <label>
                Department or business unit name
                <input
                  required
                  maxLength={120}
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="e.g. Estates & Property Development"
                />
              </label>

              <label>
                Type
                <select
                  value={form.department_type}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      department_type: event.target.value,
                    })
                  }
                >
                  {TYPES.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Description
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Describe the responsibilities and activities..."
                />
              </label>

              <label>
                Display order
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.display_order}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      display_order: event.target.value,
                    })
                  }
                />
              </label>

              {error && (
                <div className="departments-error-message">{error}</div>
              )}

              <div className="departments-modal-actions">
                <button
                  type="button"
                  className="departments-cancel-button"
                  onClick={() => setModalOpen(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="departments-primary-button"
                  disabled={saving}
                >
                  <Save size={17} />
                  {saving
                    ? "Saving..."
                    : editing
                      ? "Save Changes"
                      : "Create Department"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
    
