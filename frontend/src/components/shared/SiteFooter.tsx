import "./shared.css";

type SiteFooterProps = {
  /** Brand or team name displayed in the footer */
  brandName?: string;
};

/**
 * Minimal, consistent footer shared across Landing, Auth, and Template pages.
 */
export function SiteFooter({ brandName = "HackTemplate" }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <span>
        © {year} {brandName}
      </span>
    </footer>
  );
}
