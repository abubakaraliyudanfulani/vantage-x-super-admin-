
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type DocumentRecord = {
  id: string;
  title: string;
  description: string | null;
  document_type: string;
  storage_path: string;
  file_name: string;
  file_size: number | null;
  mime_type: string | null;
  is_downloadable: boolean;
  publication_status: "draft" | "published" | "archived";
  display_order: number;
  created_at: string;
  updated_at: string;
};

const categories = [
  "company_profile",
  "brochure",
  "annual_report",
  "policy",
  "legal",
  "presentation",
  "other",
];

const categoryLabels: Record<string, string> = {
  company_profile: "Company Profile",
  brochure: "Brochure",
  annual_report: "Annual Report",
  policy: "Policy",
  legal: "Legal Document",
  presentation: "Presentation",
  other: "Other",
};

function formatSize(bytes: number | null) {
  if (!bytes) return "—";
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function CompanyDocumentsPage() {
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const [showUpload, setShowUpload] = useState(false);
  const [editing, setEditing] = useState<DocumentRecord | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [documentType, setDocumentType] = useState("company_profile");
  const [isDownloadable, setIsDownloadable] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const loadDocuments = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        search,
        status,
        page: String(page),
        limit: "10",
      });

      const response = await fetch(
        `/api/company-documents?${params.toString()}`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load documents.");
      }

      setDocuments(result.documents || []);
      setTotal(Number(result.total || 0));
      setTotalPages(Math.max(1, Number(result.totalPages || 1)));
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error ? err.message : "Unable to load documents."
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, page]);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  function resetForm() {
    setTitle("");
    setDescription("");
    setDocumentType("company_profile");
    setIsDownloadable(false);
    setSelectedFile(null);
    setEditing(null);
    setShowUpload(false);
  }

  function startEditing(document: DocumentRecord) {
    setEditing(document);
    setTitle(document.title);
    setDescription(document.description || "");
    setDocumentType(document.document_type);
    setIsDownloadable(document.is_downloadable);
    setSelectedFile(null);
    setShowUpload(true);
  }

  async function saveDocument(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setWorking(true);
    setMessage("");
    setError(false);

    try {
      let response: Response;

      if (editing) {
        response = await fetch(`/api/company-documents/${editing.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            description,
            document_type: documentType,
            is_downloadable: isDownloadable,
          }),
        });
      } else {
        if (!selectedFile) {
          throw new Error("Please select a document to upload.");
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("document_type", documentType);
        formData.append("is_downloadable", String(isDownloadable));
        formData.append("file", selectedFile);

        response = await fetch("/api/company-documents", {
          method: "POST",
          body: formData,
        });
      }

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save document.");
      }

      setMessage(result.message || "Document saved successfully.");
      resetForm();
      await loadDocuments();
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error ? err.message : "Unable to save document."
      );
    } finally {
      setWorking(false);
    }
  }

  async function changeStatus(
    document: DocumentRecord,
    nextStatus: DocumentRecord["publication_status"]
  ) {
    const confirmed = window.confirm(
      `Change "${document.title}" to ${nextStatus}?`
    );

    if (!confirmed) return;

    setWorking(true);
    setMessage("");
    setError(false);

    try {
      const response = await fetch(`/api/company-documents/${document.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ publication_status: nextStatus }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to update status.");
      }

      setMessage(`Document status changed to ${nextStatus}.`);
      await loadDocuments();
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error ? err.message : "Unable to update status."
      );
    } finally {
      setWorking(false);
    }
  }

  async function deleteDocument(document: DocumentRecord) {
    if (
      !window.confirm(
        `Permanently delete "${document.title}" and its stored file?`
      )
    ) {
      return;
    }

    setWorking(true);
    setMessage("");
    setError(false);

    try {
      const response = await fetch(`/api/company-documents/${document.id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete document.");
      }

      setMessage(result.message);
      await loadDocuments();
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error ? err.message : "Unable to delete document."
      );
    } finally {
      setWorking(false);
    }
  }

  async function downloadDocument(document: DocumentRecord) {
    setWorking(true);
    setMessage("");
    setError(false);

    try {
      const response = await fetch(`/api/company-documents/${document.id}`);
      const result = await response.json();

      if (!response.ok || !result.success || !result.downloadUrl) {
        throw new Error(result.message || "Unable to prepare download.");
      }

      window.open(result.downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error ? err.message : "Unable to download document."
      );
    } finally {
      setWorking(false);
    }
  }

  const draftCount = documents.filter(
    (item) => item.publication_status === "draft"
  ).length;

  const publishedCount = documents.filter(
    (item) => item.publication_status === "published"
  ).length;

  const archivedCount = documents.filter(
    (item) => item.publication_status === "archived"
  ).length;

  return (
    <main className="documents-workspace">
      <header className="documents-topbar">
        <div>
          <Link
            href="/dashboard/website/company-information"
            className="documents-back-link"
          >
            ← Back to Company Information
          </Link>
          <p className="documents-eyebrow">VANTAGE X GROUP LTD</p>
          <h1>Corporate Documents</h1>
          <p className="documents-subtitle">
            Manage official company documents, reports, brochures and records.
          </p>
        </div>

        <button
          type="button"
          className="documents-primary-button"
          onClick={() => {
            setEditing(null);
            setTitle("");
            setDescription("");
            setDocumentType("company_profile");
            setIsDownloadable(false);
            setSelectedFile(null);
            setShowUpload(true);
          }}
        >
          + Upload Document
        </button>
      </header>

      {message && (
        <div className={error ? "documents-alert error" : "documents-alert"}>
          {message}
          <button type="button" onClick={() => setMessage("")}>
            ×
          </button>
        </div>
      )}

      <section className="documents-stat-grid">
        <article className="documents-stat-card">
          <span>Total Documents</span>
          <strong>{total}</strong>
          <small>Matching current filters</small>
        </article>

        <article className="documents-stat-card">
          <span>Drafts</span>
          <strong>{draftCount}</strong>
          <small>On this page</small>
        </article>

        <article className="documents-stat-card">
          <span>Published</span>
          <strong>{publishedCount}</strong>
          <small>On this page</small>
        </article>

        <article className="documents-stat-card">
          <span>Archived</span>
          <strong>{archivedCount}</strong>
          <small>On this page</small>
        </article>
      </section>

      {showUpload && (
        <section className="documents-form-panel">
          <div className="documents-panel-heading">
            <div>
              <p className="documents-eyebrow">
                {editing ? "DOCUMENT DETAILS" : "NEW CORPORATE RECORD"}
              </p>
              <h2>{editing ? "Edit Document" : "Upload a Document"}</h2>
            </div>
            <button
              type="button"
              className="documents-close-button"
              onClick={resetForm}
              disabled={working}
            >
              ×
            </button>
          </div>

          <form onSubmit={saveDocument} className="documents-form">
            <label>
              Document Title
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={180}
                required
                placeholder="e.g. VANTAGE X Corporate Profile"
              />
            </label>

            <label>
              Description
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={3}
                placeholder="Briefly describe this document..."
              />
            </label>

            <label>
              Document Category
              <select
                value={documentType}
                onChange={(event) => setDocumentType(event.target.value)}
              >
                {categories.map((category) => (
                  <option value={category} key={category}>
                    {categoryLabels[category]}
                  </option>
                ))}
              </select>
            </label>

            {!editing && (
              <label className="documents-file-field">
                Select Document
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                  required
                  onChange={(event) =>
                    setSelectedFile(event.target.files?.[0] || null)
                  }
                />
                <small>
                  PDF, Word, Excel or PowerPoint. Maximum size: 25 MB.
                </small>
                {selectedFile && (
                  <span className="documents-selected-file">
                    Selected: {selectedFile.name} (
                    {formatSize(selectedFile.size)})
                  </span>
                )}
              </label>
            )}

            <label className="documents-checkbox-field">
              <input
                type="checkbox"
                checked={isDownloadable}
                onChange={(event) =>
                  setIsDownloadable(event.target.checked)
                }
              />
              Mark as downloadable
            </label>

            <p className="documents-form-note">
              New documents are saved as drafts. Public website publication
              is not yet connected to this workspace.
            </p>

            <div className="documents-form-actions">
              <button
                type="button"
                className="documents-secondary-button"
                onClick={resetForm}
                disabled={working}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="documents-primary-button"
                disabled={working}
              >
                {working
                  ? "Saving..."
                  : editing
                    ? "Save Changes"
                    : "Upload Document"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="documents-library-panel">
        <div className="documents-library-heading">
          <div>
            <p className="documents-eyebrow">CORPORATE RECORDS</p>
            <h2>Document Library</h2>
            <p>Search and manage your stored corporate documents.</p>
          </div>
        </div>

        <div className="documents-filter-bar">
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search documents..."
          />

          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
          >
            <option value="all">All statuses</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        {loading ? (
          <div className="documents-empty-state">Loading documents...</div>
        ) : documents.length === 0 ? (
          <div className="documents-empty-state">
            <span className="documents-empty-icon">▤</span>
            <h3>No documents found</h3>
            <p>Upload your first corporate document to begin building the library.</p>
            <button
              type="button"
              className="documents-primary-button"
              onClick={() => setShowUpload(true)}
            >
              Upload First Document
            </button>
          </div>
        ) : (
          <div className="documents-table-wrap">
            <table className="documents-table">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Category</th>
                  <th>File Size</th>
                  <th>Status</th>
                  <th>Added</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {documents.map((document) => (
                  <tr key={document.id}>
                    <td>
                      <div className="documents-file-name">
                        <span className="documents-file-icon">PDF</span>
                        <div>
                          <strong>{document.title}</strong>
                          <small>{document.file_name}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      {categoryLabels[document.document_type] ||
                        document.document_type}
                    </td>

                    <td>{formatSize(document.file_size)}</td>

                    <td>
                      <span
                        className={`documents-status ${document.publication_status}`}
                      >
                        {document.publication_status}
                      </span>
                    </td>

                    <td>{formatDate(document.created_at)}</td>

                    <td>
                      <div className="documents-row-actions">
                        <button
                          type="button"
                          onClick={() => downloadDocument(document)}
                          disabled={working}
                        >
                          Download
                        </button>

                        <button
                          type="button"
                          onClick={() => startEditing(document)}
                          disabled={working}
                        >
                          Edit
                        </button>

                        {document.publication_status === "draft" && (
                          <button
                            type="button"
                            onClick={() => changeStatus(document, "published")}
                            disabled={working}
                          >
                            Publish
                          </button>
                        )}

                        {document.publication_status === "published" && (
                          <button
                            type="button"
                            onClick={() => changeStatus(document, "archived")}
                            disabled={working}
                          >
                            Archive
                          </button>
                        )}

                        {document.publication_status === "archived" && (
                          <button
                            type="button"
                            onClick={() => changeStatus(document, "draft")}
                            disabled={working}
                          >
                            Restore
                          </button>
                        )}

                        {document.publication_status !== "published" && (
                          <button
                            type="button"
                            className="documents-delete-action"
                            onClick={() => deleteDocument(document)}
                            disabled={working}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="documents-pagination">
          <span>
            Page {page} of {totalPages}
          </span>
          <div>
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <footer className="documents-footer">
        VANTAGE X GROUP LTD · Corporate Documents Centre
      </footer>
    </main>
  );
}
                   
