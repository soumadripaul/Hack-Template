import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/shared/SiteFooter";

type BasePageLayoutProps = {
  children: ReactNode;
  /**
   * "landing" applies the #0b193d dark ink navy header + zero-padding full-bleed main.
   * "public" applies the translucent #13204a sticky header (used on Sign In / Sign Up).
   * "page" applies the standard padded content container for additional custom pages.
   */
  variant?: "landing" | "public" | "page";
  /** Optional brand name override for quick hackathon customization */
  brandPrefix?: string;
  brandHighlight?: string;
};

/**
 * BasePageLayout
 *
 * Reusable page shell providing:
 * - Keyboard-accessible skip link
 * - Sticky dark-navy header with gold shield mark & Login / Sign up actions
 * - Animated main content region (`ref-enter` entrance curve)
 * - Consistent footer
 *
 * Use `variant="page"` when building new hackathon pages so they inherit
 * the exact spacing, typography, and entrance animations automatically.
 */
export function BasePageLayout({
  children,
  variant = "page",
  brandPrefix = "Shromik",
  brandHighlight = "Shield",
}: BasePageLayoutProps) {
  const navigate = useNavigate();
  const isLanding = variant === "landing";
  const isFullBleed = variant === "landing" || variant === "public";

  return (
    <div className="route-group-shell">
      <a className="skip-link" href="#route-main-content">
        Skip to main content
      </a>

      <header
        className={`route-group-header route-group-header-public ${
          isLanding ? "route-group-header-landing" : ""
        }`}
      >
        <Link className="route-group-brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            <ShieldCheck size={18} />
          </span>
          <span>
            {brandPrefix}
            <strong>{brandHighlight}</strong>
          </span>
        </Link>

        <nav aria-label="Public navigation" className="route-group-nav-actions">
          <Button
            variant="outline"
            size="sm"
            className={isLanding ? "landing-header-login-btn" : undefined}
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
          <Button
            size="sm"
            className={isLanding ? "landing-header-signup-btn" : undefined}
            onClick={() => navigate("/signup")}
          >
            Sign up
          </Button>
        </nav>
      </header>

      <main
        id="route-main-content"
        className={
          isLanding
            ? "route-group-content route-group-content-landing"
            : isFullBleed
              ? "route-group-content"
              : "route-group-content"
        }
        tabIndex={-1}
      >
        {children}
      </main>

      <SiteFooter brandName={`${brandPrefix}${brandHighlight}`} />
    </div>
  );
}
