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
 * SignUpPage
 *
 * Pure frontend UI replica of the reference Sign-up view.
 * - Matches the exact card geometry, pill tab toggle, 3-column role selector,
 *   2-column `.signup-fields-row`, and royal-blue gradient submit button.
 * - Contains NO backend logic or API calls; form submission validates UI fields
 *   and displays a placeholder status message ready for backend integration.
 */
export function SignUpPage() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<UserRole>("worker");
  const [fullName, setFullName] = useState("");
  const [department, setDepartment] = useState("Dhaka Unit A — Operations");
  const [email, setEmail] = useState("");
  const [workerId, setWorkerId] = useState("");
  const [officerId, setOfficerId] = useState("");
  const [password, setPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);

  const selectedRoleLabel =
    ROLE_OPTIONS.find((role) => role.id === selectedRole)?.label ?? "Worker";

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

    if (
      !fullName.trim() ||
      !hasIdentity ||
      password.trim().length < 4 ||
      (selectedRole === "admin" && !verificationCode.trim())
    ) {
      setIsError(true);
      setFeedback(
        "Enter your full name, required account details, a password (at least 4 characters), and an admin verification code if required."
      );
      return;
    }

    // UI-only placeholder: connect your account registration API call here
    setFeedback(
      `UI template ready — connect your sign-up handler for ${fullName.trim()} (${selectedRoleLabel}).`
    );
  }

  return (
    <BasePageLayout variant="public">
      <section className="login-page" aria-labelledby="signup-title">
        <div className="auth-container">
          <Card className="login-card">
            <CardHeader>
              <div className="auth-mode-tabs" role="tablist" aria-label="Authentication mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={false}
                  className="auth-tab"
                  onClick={() => navigate("/login")}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={true}
                  className="auth-tab active"
                >
                  Sign up
                </button>
              </div>

              <PageHeader
                eyebrow="ShromikShield Workspace"
                title="Create account"
                titleId="signup-title"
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
                <div className="signup-fields-row">
                  <div>
                    <label htmlFor="signup-name">Full name</label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="e.g. Rahim Uddin"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="signup-dept">Facility / Department</label>
                    <Input
                      id="signup-dept"
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                    />
                  </div>
                </div>

                {selectedRole === "worker" ? (
                  <div>
                    <label htmlFor="signup-worker-id">Worker ID</label>
                    <Input
                      id="signup-worker-id"
                      type="text"
                      autoCapitalize="characters"
                      placeholder="e.g. WRK-1001"
                      value={workerId}
                      onChange={(e) => setWorkerId(e.target.value)}
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="signup-email">Email address</label>
                    <Input
                      id="signup-email"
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
                    <label htmlFor="signup-officer-id">Officer ID</label>
                    <Input
                      id="signup-officer-id"
                      type="text"
                      autoCapitalize="characters"
                      placeholder="e.g. OFF-1001"
                      value={officerId}
                      onChange={(e) => setOfficerId(e.target.value)}
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="signup-password">Password</label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                {selectedRole === "admin" && (
                  <div>
                    <label htmlFor="signup-verification-code">Verification code</label>
                    <Input
                      id="signup-verification-code"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="Enter verification code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                    />
                    <p className="auth-helper-text">
                      Admins must enter a valid workspace verification code to register.
                    </p>
                  </div>
                )}

                <Button type="submit" size="lg" className="auth-submit-btn">
                  Create {selectedRoleLabel} account
                </Button>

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
