"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  UserRound,
  CalendarDays,
  Database,
  ShieldCheck,
  RefreshCw,
  AlertCircle,
  LoaderCircle,
  AtSign,
  Fingerprint,
} from "lucide-react";

type Member = {
  id: string;
  full_name: string;
  username: string;
  bio: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export default function CommunityMemberDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadMember() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/community/members/${encodeURIComponent(id)}`,
        { cache: "no-store" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Unable to retrieve member details."
        );
      }

      setMember(result.member);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) void loadMember();
  }, [id]);

  const formatDate = (value: string) =>
    new Date(value).toLocaleString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/community/members"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Member Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            COMMUNITY MANAGEMENT / MEMBER RECORD
          </div>

          <h1>Individual Member Details</h1>

          <p>
            Authorised administrative access to an
            individual VANTAGE X Community profile.
          </p>
        </section>

        {loading ? (
          <section className="workspace-empty">
            <LoaderCircle size={34} className="animate-spin" />
            <h2>Loading member record</h2>
            <p>Retrieving verified Community profile information.</p>
          </section>
        ) : error ? (
          <section className="workspace-empty">
            <AlertCircle size={34} />
            <h2>Unable to load member</h2>
            <p>{error}</p>
            <button
              type="button"
              onClick={() => void loadMember()}
              className="workspace-back"
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </section>
        ) : member ? (
          <>
            <section className="workspace-notice">
              <ShieldCheck size={22} />
              <div>
                <strong>Protected member record</strong>
                <p>
                  This page displays existing Community
                  profile information. It does not modify
                  authentication, membership permissions
                  or account status.
                </p>
              </div>
            </section>

            <section className="workspace-section">
              <div className="management-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 22,
                  }}
                >
                  
{member.avatar_url ? (
  <a
    href={member.avatar_url}
    target="_blank"
    rel="noopener noreferrer"
    title="Open full-size profile image"
    style={{
      display: "inline-block",
      borderRadius: "50%",
      lineHeight: 0,
      cursor: "zoom-in",
      border: "3px solid #c5a36a",
      padding: 4,
      background: "#091725",
    }}
  >
    <img
      src={member.avatar_url}
      alt={`${member.full_name} profile`}
      loading="eager"
      referrerPolicy="no-referrer"
      style={{
        display: "block",
        width: 160,
        height: 160,
        maxWidth: "none",
        borderRadius: "50%",
        objectFit: "cover",
        background: "#091725",
      }}
    />
  </a>
) : (
  
                    <div
                      className="area-icon"
                      style={{ width: 116, height: 116 }}
                    >
                      <UserRound size={45} />
                    </div>
                  )}

                  <div>
                    <span className="workspace-kicker">
                      COMMUNITY MEMBER
                    </span>
                    <h2>{member.full_name}</h2>
                    <p>@{member.username}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="workspace-section">
              <div className="workspace-section-heading">
                <div>
                  <span className="workspace-kicker">
                    PROFILE INFORMATION
                  </span>
                  <h2>Member identity</h2>
                </div>
              </div>

              <div className="information-panel">
                <div className="information-row">
                  <UserRound size={19} />
                  <div>
                    <strong>Full name</strong>
                    <p>{member.full_name}</p>
                  </div>
                </div>

                <div className="information-row">
                  <AtSign size={19} />
                  <div>
                    <strong>Username</strong>
                    <p>@{member.username}</p>
                  </div>
                </div>

                <div className="information-row">
                  <Fingerprint size={19} />
                  <div>
                    <strong>Community Member ID</strong>
                    <p style={{ overflowWrap: "anywhere" }}>
                      {member.id}
                    </p>
                  </div>
                </div>

                <div className="information-row">
                  <UserRound size={19} />
                  <div>
                    <strong>Biography</strong>
                    <p>{member.bio || "No biography provided."}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="workspace-section">
              <div className="workspace-section-heading">
                <div>
                  <span className="workspace-kicker">
                    RECORD HISTORY
                  </span>
                  <h2>Registration and updates</h2>
                </div>
              </div>

              <div className="information-panel">
                <div className="information-row">
                  <CalendarDays size={19} />
                  <div>
                    <strong>Registration date</strong>
                    <p>{formatDate(member.created_at)}</p>
                  </div>
                </div>

                <div className="information-row">
                  <Database size={19} />
                  <div>
                    <strong>Last profile update</strong>
                    <p>{formatDate(member.updated_at)}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="workspace-notice">
              <ShieldCheck size={21} />
              <div>
                <strong>Administrative controls</strong>
                <p>
                  Account verification, role assignment,
                  restrictions, suspension and deletion
                  remain unavailable until their dedicated
                  database structures and audited workflows
                  are implemented.
                </p>
              </div>
            </section>
          </>
        ) : null}

        <footer className="workspace-footer">
          <span>VANTAGE X GROUP LTD — Estates &amp; Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </footer>
      </div>
    </main>
  );
            }
