import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { HardHat, Shield, UserCog } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BasePageLayout } from "@/layouts/BasePageLayout";

type UserRole = "worker" | "officer" | "admin";

const ROLE_OPTIONS: Array<{
  id: UserRole;
  label: string;
  icon: typeof HardHat;
}> = [
  { id: "worker", label: "Worker", icon: HardHat },
  { id: "officer", label: "Safety Officer", icon: Shield },
  { id: "admin", label: "Admin", icon: UserCog },
];

/**
 * SignInPage
 *
 * Pure frontend UI replica of the reference Sign-in & Forgot-password views.
 * - Features the deep navy (#13204a) radial-glow canvas, centered white card
 *   with `ref-enter` entrance animation, pill mode tabs, and 3-column role selector.
 * - Contains NO backend logic or API calls; form submission validates UI fields
 *   and displays a placeholder status message ready for backend integration.
 */
export function SignInPage() {
  const navigate = useNavigate();
  const [view, setView] = useState<"login" | "forgot">("login");
  const [selectedRole, setSelectedRole] = useState<UserRole>("worker");
  const [email, setEmail] = useState("");
  const [workerId, setWorkerId] = useState("");
  const [officerId, setOfficerId] = useState("");
  const [password, setPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);

  function handleRoleSelect(role: UserRole) {
    setSelectedRole(role);
    setFeedback("");
    setIsError(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsError(false);

    const hasIdentity =
      selectedRole === "worker"
        ? Boolean(workerId.trim())
        : selectedRole === "officer"
          ? Boolean(email.trim() && officerId.trim())
          : Boolean(email.trim());

    if (view === "forgot") {
      if (!hasIdentity) {
        setIsError(true);
        setFeedback("Enter the account details required for your selected role.");
        return;
      }
      // UI-only placeholder: connect your password-recovery endpoint here
      setFeedback("Password recovery is not connected in this UI template.");
      return;
    }

    if (
      !hasIdentity ||
      !password.trim() ||
      (selectedRole === "admin" && !verificationCode.trim())
    ) {
      setIsError(true);
      setFeedback(
        "Enter all required account details, password, and verification code if requested."
      );
      return;
    }

    // UI-only placeholder: connect your sign-in API call here
    setFeedback(
      `UI template ready — connect your sign-in handler for the ${selectedRole} role.`
    );
  }

  return (
    <BasePageLayout variant="public">
      <section className="login-page" aria-labelledby="login-title">
        <div className="auth-container">
          <Card className="login-card">
            <CardHeader>
              <div className="auth-mode-tabs" role="tablist" aria-label="Authentication mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={true}
                  className="auth-tab active"
                  onClick={() => {
                    setView("login");
                    setFeedback("");
                    setIsError(false);
                  }}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={false}
                  className="auth-tab"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </button>
              </div>

              <PageHeader
                eyebrow="ShromikShield Workspace"
                title={view === "login" ? "Sign in" : "Forgot password"}
                titleId="login-title"
              />
            </CardHeader>

            <CardContent>
              <div className="role-selector-group" role="group" aria-label="Select role">
                <span className="role-selector-label">Select role</span>
                <div className="role-selector-grid">
                  {ROLE_OPTIONS.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      className={`role-option-card ${selectedRole === id ? "selected" : ""}`}
                      onClick={() => handleRoleSelect(id)}
                    >
                      <Icon size={18} aria-hidden="true" />
                      <strong>{label}</strong>
                    </button>
                  ))}
                </div>
              </div>

              <form className="login-form" onSubmit={handleSubmit}>
                {selectedRole === "worker" ? (
                  <div>
                    <label htmlFor="signin-worker-id">Worker ID</label>
                    <Input
                      id="signin-worker-id"
                      type="text"
                      autoCapitalize="characters"
                      placeholder="e.g. WRK-1001"
                      value={workerId}
                      onChange={(e) => setWorkerId(e.target.value)}
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="signin-email">Email address</label>
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder={
                        selectedRole === "admin"
                          ? "admin@shromikshield.org"
                          : "name@shromikshield.org"
                      }
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                )}

                {selectedRole === "officer" && (
                  <div>
                    <label htmlFor="signin-officer-id">Officer ID</label>
                    <Input
                      id="signin-officer-id"
                      type="text"
                      autoCapitalize="characters"
                      placeholder="e.g. OFF-1001"
                      value={officerId}
                      onChange={(e) => setOfficerId(e.target.value)}
                    />
                  </div>
                )}

                {view !== "forgot" && (
                  <div>
                    <label htmlFor="signin-password">Password</label>
                    <Input
                      id="signin-password"
                      type="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                )}

                {selectedRole === "admin" && view !== "forgot" && (
                  <div>
                    <label htmlFor="signin-verification-code">Verification code</label>
                    <Input
                      id="signin-verification-code"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="Enter verification code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                    />
                    <p className="auth-helper-text">
                      Admins must enter their workspace verification code at every sign-in.
                    </p>
                  </div>
                )}

                <Button type="submit" size="lg" className="auth-submit-btn">
                  {view === "login" ? "Sign in to workspace" : "Get password help"}
                </Button>

                {view === "login" ? (
                  <button
                    type="button"
                    className="auth-text-button"
                    onClick={() => {
                      setView("forgot");
                      setFeedback("");
                      setIsError(false);
                    }}
                  >
                    Forgot password?
                  </button>
                ) : (
                  <button
                    type="button"
                    className="auth-text-button"
                    onClick={() => {
                      setView("login");
                      setFeedback("");
                      setIsError(false);
                    }}
                  >
                    Back to sign in
                  </button>
                )}

                {feedback && (
                  <p
                    className={`login-feedback ${isError ? "login-feedback-error" : ""}`}
                    role="status"
                  >
                    {feedback}
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </BasePageLayout>
  );
}
