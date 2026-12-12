import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BasePageLayout } from "@/layouts/BasePageLayout";

/**
 * 6-Step Interactive Workflow Data
 * Each step includes an SVG path (`pathLength={100}`) that animates with
 * `.landing-draw` (0.65s ease-out stroke-dashoffset) when activated.
 */
const LANDING_FLOW: Array<{ name: string; desc: string; path: string }> = [
  {
    name: "SafeVoice",
    desc: "A worker reports by voice, text or photo.",
    path: "M9 3h6v11H9zM5 11a7 7 0 0014 0M12 18v3",
  },
  {
    name: "HazardLink AI",
    desc: "Similar reports are suggested as one case.",
    path: "M6 6l6 6 6-6M12 12v7",
  },
  {
    name: "RiskPulse",
    desc: "The case gets an explainable review priority.",
    path: "M2 12h5l3-8 4 16 3-8h5",
  },
  {
    name: "HazardMap",
    desc: "Hotspots appear on the floor map.",
    path: "M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 9v.1",
  },
  {
    name: "RecurrenceGuard",
    desc: "A returning hazard is flagged.",
    path: "M20 12a8 8 0 11-3-6M18 2v5h-5",
  },
  {
    name: "ShieldVerify",
    desc: "The fix is checked before the case closes.",
    path: "M4 13l5 5L20 6",
  },
];

const HERO_DIAGRAM_CARDS = [
  { worker: "Worker A", text: "Sparks at panel E-04" },
  { worker: "Worker B", text: "Burning smell near E-04" },
  { worker: "Worker C", text: "E-04 overheats again" },
];

const PRICING_TIERS = [
  { name: "Worker", price: "Free", desc: "Report, track, request review" },
  { name: "Factory Basic", price: "BDT 5,000", desc: "Per site per month, core workflow" },
  { name: "Factory Pro", price: "BDT 12,000", desc: "Per site per month, analytics" },
  { name: "Enterprise", price: "Custom", desc: "Multi-site and buyer integrations" },
];

/**
 * LandingPage
 *
 * Exact visual and motion replica of the reference landing page:
 * 1. Dark ink navy (#0b193d) hero with pulsing radial aura (`landing-aura`, 7s)
 *    and staggered text/button entrance (`landing-enter`, 0s / 0.12s / 0.24s).
 * 2. Hero diagram featuring 3 levitating worker cards (`landing-float`, 3.6s,
 *    0.6s stagger), animated dashed bezier connectors (`landing-stitch`, 1.4s),
 *    and a popping/pulsing gold hazard pill (`landing-pop-ring`).
 * 3. Continuous diagonal hazard stripe (`landing-stripe-move`, 3s linear).
 * 4. Interactive 6-step workflow grid auto-advancing every 2.8s (respecting
 *    `prefers-reduced-motion`) with SVG stroke-draw (`landing-draw`, 0.65s).
 * 5. 3-column impact band and 4-column pricing grid with hover elevation.
 */
export function LandingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  // Auto-advance the 6-step workflow every 2800ms unless paused or reduced-motion is enabled
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!auto || prefersReducedMotion) return;

    const id = window.setInterval(
      () => setStep((s) => (s + 1) % LANDING_FLOW.length),
      2800
    );
    return () => window.clearInterval(id);
  }, [auto]);

  return (
    <BasePageLayout variant="landing">
      <div className="ss-landing-page">
        {/* --- Hero Section --- */}
        <section className="ss-landing-hero-wrap" aria-labelledby="landing-title">
          <div className="ss-landing-hero-inner">
            <div className="ss-landing-hero-copy landing-enter">
              <h1 id="landing-title">Every voice. Every hazard. Every life.</h1>
              <p>
                ShromikShield turns frontline worker reports into traceable, connected, and
                human-verified workplace safety actions across factory floors.
              </p>
              <div className="ss-landing-hero-actions">
                <Button size="lg" className="ss-btn-hi" onClick={() => navigate("/login")}>
                  Login <ArrowRight aria-hidden="true" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="ss-btn-outline-light"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </Button>
              </div>
            </div>

            {/* Animated Node-to-Outcome Diagram */}
            <div
              className="ss-landing-diagram"
              aria-label="Three reports connect into one possible hazard"
            >
              <svg
                className="ss-landing-diagram-svg"
                viewBox="0 0 400 320"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {[45, 160, 275].map((y) => (
                  <path
                    key={y}
                    className="landing-stitch"
                    d={`M180 ${y}C260 ${y} 230 160 300 160`}
                    fill="none"
                    stroke="#ffc21c"
                    strokeWidth="2.5"
                  />
                ))}
              </svg>

              {HERO_DIAGRAM_CARDS.map((item, i) => (
                <div
                  key={item.worker}
                  className="ss-worker-card landing-float"
                  style={{ top: `${i * 36 + 4}%`, animationDelay: `${i * 0.6}s` }}
                >
                  <strong>{item.worker}</strong>
                  <span>{item.text}</span>
                </div>
              ))}

              <div className="ss-hazard-pill-wrap">
                <div
                  className="ss-hazard-pill landing-pop-ring"
                  style={{ animationDelay: "1s" }}
                >
                  Possible electrical hazard
                </div>
              </div>
            </div>
          </div>

          {/* Animated Diagonal Hazard Stripe Divider */}
          <div className="ss-hazard-stripe" aria-hidden="true" />
        </section>

        {/* --- 6-Step Interactive Workflow Section --- */}
        <section id="features" className="ss-landing-section" aria-labelledby="workflow-title">
          <h2 id="workflow-title">From one report to a verified fix</h2>
          <ol className="ss-flow-grid">
            {LANDING_FLOW.map((item, i) => {
              const isActive = step === i;
              return (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(i);
                      setAuto(false);
                    }}
                    aria-pressed={isActive}
                    className={`ss-flow-card ${isActive ? "active" : ""}`}
                  >
                    <svg
                      width="34"
                      height="34"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={isActive ? "#ffc21c" : "#2f55d4"}
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      {/* Key toggle retriggers the 0.65s stroke-dashoffset draw animation */}
                      <path
                        key={isActive ? "on" : "off"}
                        className={isActive ? "landing-draw" : ""}
                        pathLength={100}
                        d={item.path}
                      />
                    </svg>
                    <span className="ss-flow-step-num">{i + 1}</span>
                    <span className="ss-flow-step-name">{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <p key={step} className="ss-flow-caption landing-enter">
            {LANDING_FLOW[step].desc}
          </p>
          <button
            type="button"
            className="ss-flow-toggle-btn"
            onClick={() => setAuto((prev) => !prev)}
          >
            {auto ? "Pause" : "Play"}
          </button>
        </section>

        {/* --- Platform Impact Section --- */}
        <section className="ss-landing-cards-band" aria-label="Platform impact">
          <div className="ss-landing-section">
            <h2>Built for frontline safety teams</h2>
            <p className="ss-landing-cards-sub">
              Connect fragmented reports, surface reviewable insights, and document verified closure.
            </p>
            <div className="ss-impact-grid">
              <div className="ss-impact-panel">
                <h3>Problem</h3>
                <p>Hazard reports can be fragmented across paper forms, shifts, and departments.</p>
              </div>
              <div className="ss-impact-panel">
                <h3>Solution</h3>
                <p>
                  Preserve original worker reports, surface reviewable insights, and maintain a
                  traceable investigation.
                </p>
              </div>
              <div className="ss-impact-panel">
                <h3>Human impact</h3>
                <p>
                  Make unresolved hazards faster to investigate and verified closure easier to
                  document.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- Pricing Section --- */}
        <section id="pricing" className="ss-landing-section" aria-labelledby="pricing-title">
          <h2 id="pricing-title">Free for workers. Sustainable for factories.</h2>
          <p className="ss-pricing-subtitle">Proposed prices, still to be tested.</p>
          <div className="ss-pricing-grid">
            {PRICING_TIERS.map((tier) => (
              <div key={tier.name} className="ss-pricing-card">
                <h3>{tier.name}</h3>
                <p className="ss-pricing-price">{tier.price}</p>
                <p className="ss-pricing-desc">{tier.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </BasePageLayout>
  );
}
