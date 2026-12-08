
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
  LoaderCircle,
  ShieldAlert,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function SuperAdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        setError("The email address or password is incorrect.");
        return;
      }

      const verificationResponse = await fetch(
        "/api/auth/verify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          cache: "no-store",
        }
      );

      const verification = await verificationResponse.json();

      if (!verificationResponse.ok || !verification.success) {
        setError(
          "Your account does not have verified Super Administrator access."
        );
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch (error) {
  console.error("VANTAGE X login diagnostic:", error);

  if (
    error instanceof Error &&
    error.message.includes("environment variables")
  ) {
    setError(
      "Supabase connection settings are missing from this deployment. Please contact the administrator."
    );
  } else {
    setError(
      "The login request failed. Please try again. If the problem continues, the administrator must check the deployment logs."
    );
  }
    }
  finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-shell">
      <section className="login-brand-panel">
        <div className="brand-content">
          <div className="brand-symbol">
            <ShieldCheck size={38} strokeWidth={1.5} />
          </div>

          <p className="brand-overline">VANTAGE X GROUP LTD</p>

          <h1>
            Building Value.
            <br />
            <span>Creating Opportunities.</span>
          </h1>

          <div className="gold-line" />

          <p className="brand-description">
            A centralised command environment for corporate
            administration, intelligent business management,
            security and operational oversight.
          </p>

          <div className="brand-footer">
            <span>SUPER ADMINISTRATION CENTRE</span>
            <span>EST. VANTAGE X</span>
          </div>
        </div>

        <div className="brand-decoration decoration-one" />
        <div className="brand-decoration decoration-two" />
      </section>

      <section className="login-form-panel">
        <div className="login-card">
          <div className="mobile-brand">
            <ShieldCheck size={30} />
            <span>VANTAGE X</span>
          </div>

          <div className="login-heading">
            <span className="eyebrow">SECURE ADMINISTRATIVE ACCESS</span>
            <h2>Welcome back</h2>
            <p>
              Sign in with your authorised administrator
              credentials to continue.
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="admin-email">
                Email address
              </label>

              <div className="input-wrapper">
                <Mail size={18} />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="admin-password">
                Password
              </label>

              <div className="input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  disabled={loading}
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error" role="alert">
                <ShieldAlert size={18} />
                <span>{error}</span>
              </div>
            )}

            <button
              className="login-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle className="spin" size={19} />
                  Verifying access...
                </>
              ) : (
                <>
                  Access Administration Centre
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="security-note">
            <LockKeyhole size={16} />
            <p>
              Protected administrative environment.
              Access is restricted to verified and authorised
              personnel.
            </p>
          </div>

          <div className="login-bottom">
            <span>VANTAGE X GROUP LTD</span>
            <span>SECURE ACCESS PORTAL</span>
          </div>
        </div>
      </section>

      <style jsx>{`
        .login-shell {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #f7f5ef;
        }

        .login-brand-panel {
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding: 65px;
          background: #091725;
          color: white;
        }

        .brand-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 570px;
          margin: auto;
        }

        .brand-symbol {
          width: 75px;
          height: 75px;
          display: grid;
          place-items: center;
          margin-bottom: 35px;
          border: 1px solid #c5a36a;
          border-radius: 18px;
          color: #c5a36a;
        }

        .brand-overline,
        .eyebrow {
          color: #c5a36a;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2.5px;
        }

        .brand-content h1 {
          margin-top: 22px;
          color: white;
          font-family: "Playfair Display", serif;
          font-size: clamp(38px, 4.5vw, 64px);
          line-height: 1.2;
          font-weight: 600;
        }

        .brand-content h1 span {
          color: #c5a36a;
        }

        .gold-line {
          width: 75px;
          height: 3px;
          margin: 30px 0;
          background: #c5a36a;
        }

        .brand-description {
          max-width: 460px;
          color: #bdc8d5;
          font-size: 15px;
          line-height: 2;
        }

        .brand-footer {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 15px;
          margin-top: 95px;
          padding-top: 25px;
          border-top: 1px solid #26384a;
          color: #aab6c3;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .brand-decoration {
          position: absolute;
          border: 1px solid rgba(197, 163, 106, 0.12);
          border-radius: 50%;
          pointer-events: none;
        }

        .decoration-one {
          width: 470px;
          height: 470px;
          right: -230px;
          top: -130px;
        }

        .decoration-two {
          width: 650px;
          height: 650px;
          right: -320px;
          top: -220px;
        }

        .login-form-panel {
          display: grid;
          place-items: center;
          padding: 45px;
        }

        .login-card {
          width: 100%;
          max-width: 450px;
        }

        .mobile-brand {
          display: none;
        }

        .login-heading {
          margin-bottom: 35px;
        }

        .login-heading h2 {
          margin: 15px 0 10px;
          font-size: 34px;
          font-weight: 800;
        }

        .login-heading p {
          color: #748092;
          line-height: 1.8;
        }

        .form-group {
          margin-bottom: 23px;
        }

        .form-group label {
          display: block;
          margin-bottom: 9px;
          color: #172333;
          font-size: 13px;
          font-weight: 700;
        }

        .input-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 55px;
          padding: 0 15px;
          border: 1px solid #e2e5e9;
          border-radius: 10px;
          background: white;
          color: #8993a0;
          transition: border-color 0.2s;
        }

        .input-wrapper:focus-within {
          border-color: #c5a36a;
        }

        .input-wrapper input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #172333;
          font-size: 13px;
        }

        .input-wrapper input:focus-visible {
          outline: none;
        }

        .password-toggle {
          display: grid;
          place-items: center;
          border: 0;
          background: transparent;
          color: #748092;
        }

        .login-submit {
          width: 100%;
          min-height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 30px;
          border: 0;
          border-radius: 10px;
          background: #091725;
          color: white;
          font-size: 13px;
          font-weight: 700;
          transition: background 0.2s;
        }

        .login-submit:hover {
          background: #172e46;
        }

        .login-submit:disabled {
          opacity: 0.7;
          cursor: wait;
        }

        .login-error {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          padding: 13px;
          border: 1px solid #f2caca;
          border-radius: 9px;
          background: #fff0f0;
          color: #b33d3d;
          font-size: 12px;
        }

        .security-note {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          margin-top: 35px;
          padding: 18px;
          border: 1px solid #e8e5dc;
          border-radius: 10px;
          background: white;
          color: #c5a36a;
        }

        .security-note p {
          color: #748092;
          font-size: 11px;
          line-height: 1.8;
        }

        .login-bottom {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-top: 45px;
          padding-top: 20px;
          border-top: 1px solid #e4e5e6;
          color: #8b94a0;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 900px) {
          .login-shell {
            grid-template-columns: 1fr;
          }

          .login-brand-panel {
            display: none;
          }

          .login-form-panel {
            min-height: 100vh;
            padding: 30px 22px;
          }

          .mobile-brand {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 65px;
            color: #c5a36a;
            font-size: 17px;
            font-weight: 800;
            letter-spacing: 2px;
          }
        }

        @media (max-width: 480px) {
          .login-heading h2 {
            font-size: 29px;
          }

          .login-bottom {
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
      }
