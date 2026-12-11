"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Users,
  Search,
  RefreshCw,
  ShieldCheck,
  Database,
  CalendarDays,
  UserRound,
  X,
  AlertCircle,
  LoaderCircle,
  Eye,
} from "lucide-react";

type CommunityMember = {
  id: string;
  full_name: string;
  username: string;
  bio: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export default function CommunityMembersPage() {
  const [members, setMembers] = useState<CommunityMember[]>([]);
  const [search, setSearch] = useState("");
  const [selectedMember, setSelectedMember] =
    useState<CommunityMember | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/community/members", {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Unable to load Community members."
        );
      }

      setMembers(result.members || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMembers();
  }, [loadMembers]);

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return members;

    return members.filter(
      (member) =>
        member.full_name.toLowerCase().includes(query) ||
        member.username.toLowerCase().includes(query) ||
        member.id.toLowerCase().includes(query)
    );
  }, [members, search]);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/community"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Community Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            COMMUNITY MANAGEMENT / MEMBER ADMINISTRATION
          </div>

          <h1>Community Member Management</h1>

          <p>
            Manage visibility of VANTAGE X Community
            membership records through the authorised
            Super Admin Centre.
          </p>

          <div className="workspace-status">
            <span />
            Live Community database connection
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={22} />
          <div>
            <strong>Protected member administration</strong>
            <p>
              Member records are retrieved through the
              authorised Super Admin API. This workspace
              currently supports viewing and searching
              member profiles. Account restrictions,
              role changes and deletion are not enabled.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMMUNITY MEMBERSHIP
              </span>
              <h2>Registered members</h2>
              <p>
                Live profile records retrieved from
                VANTAGE X COMMUNITY.
              </p>
            </div>

            <button
              type="button"
              onClick={() => void loadMembers()}
              disabled={loading}
              className="workspace-back"
              style={{ cursor: loading ? "wait" : "pointer" }}
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <Users size={22} />
              <div>
                <strong>{members.length}</strong>
                <p>Member profiles retrieved</p>
              </div>
            </div>

            <div className="information-row">
              <Database size={22} />
              <div>
                <strong>Connected</strong>
                <p>Community Supabase database</p>
              </div>
            </div>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                MEMBER DIRECTORY
              </span>
              <h2>Member records</h2>
              <p>
                Search by full name, username or member ID.
              </p>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                border: "1px solid var(--border, #d6dce3)",
                borderRadius: 12,
                padding: "12px 15px",
                background: "var(--background, #fff)",
              }}
            >
              <Search size={19} />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search Community members..."
                aria-label="Search Community members"
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: 0,
                  outline: 0,
                  background: "transparent",
                  color: "inherit",
                  fontSize: 15,
                }}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="workspace-empty">
              <LoaderCircle size={32} className="animate-spin" />
              <h2>Loading member records</h2>
              <p>
                Connecting to the Community database...
              </p>
            </div>
          ) : error ? (
            <div className="workspace-empty">
              <AlertCircle size={34} />
              <h2>Unable to load members</h2>
              <p>{error}</p>
              <button
                type="button"
                onClick={() => void loadMembers()}
                className="workspace-back"
              >
                <RefreshCw size={16} />
                Try again
              </button>
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="workspace-empty">
              <Users size={34} />
              <h2>
                {members.length === 0
                  ? "No member profiles found"
                  : "No matching members"}
              </h2>
              <p>
                {members.length === 0
                  ? "No Community profile records were returned."
                  : "Try another name or username."}
              </p>
            </div>
          ) : (
            <div className="management-grid">
              {filteredMembers.map((member) => (
                <article
                  className="management-card"
                  key={member.id}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      marginBottom: 16,
                    }}
                  >
                    {member.avatar_url ? (
                      <img
                        src={member.avatar_url}
                        alt={`${member.full_name}'s profile`}
                        style={{
                          width: 58,
                          height: 58,
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid #c5a36a",
                        }}
                      />
                    ) : (
                      <div className="area-icon">
                        <UserRound size={25} />
                      </div>
                    )}

                    <div style={{ minWidth: 0 }}>
                      <h3>{member.full_name}</h3>
                      <p>@{member.username}</p>
                    </div>
                  </div>

                  <div className="card-bottom">
                    <CalendarDays size={15} />
                    <span>
                      Joined {formatDate(member.created_at)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    className="workspace-back"
                    style={{ marginTop: 18 }}
                  >
                    <Eye size={16} />
                    View member record
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        {selectedMember && (
          <section className="workspace-section">
            <div className="information-panel">
              <div
                className="workspace-section-heading"
                style={{ padding: 20 }}
              >
                <div>
                  <span className="workspace-kicker">
                    INDIVIDUAL MEMBER RECORD
                  </span>
                  <h2>{selectedMember.full_name}</h2>
                  <p>@{selectedMember.username}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="workspace-back"
                >
                  <X size={17} />
                  Close
                </button>
              </div>

              <div className="information-row">
                <UserRound size={18} />
                <span>Member ID: {selectedMember.id}</span>
              </div>

              <div className="information-row">
                <CalendarDays size={18} />
                <span>
                  Registration date: {formatDate(selectedMember.created_at)}
                </span>
              </div>

              <div className="information-row">
                <Database size={18} />
                <span>
                  Last profile update: {formatDate(selectedMember.updated_at)}
                </span>
              </div>

              <div className="information-row">
                <Eye size={18} />
                <span>
                  Bio: {selectedMember.bio || "No biography provided"}
                </span>
              </div>
            </div>
          </section>
        )}

        <section className="workspace-notice">
          <ShieldCheck size={21} />
          <div>
            <strong>Administrative safeguards</strong>
            <p>
              Profile viewing is enabled. Verification,
              moderation, suspension, account deletion
              and role assignment require separately
              verified permissions, database support
              and auditable administrative workflows.
            </p>
          </div>
        </section>

        <footer className="workspace-footer">
          <span>VANTAGE X GROUP LTD — Estates &amp; Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </footer>
      </div>
    </main>
  );
    }
                
