import type { ReactNode } from "react";
import "./shared.css";

type PageHeaderProps = {
  /** Main page or card heading */
  title: string;
  /** Optional id for aria-labelledby accessibility linking */
  titleId?: string;
  /** Small uppercase label above the title */
  eyebrow?: string;
  /** Supporting subtitle or description */
  description?: ReactNode;
  /** Optional right-aligned action buttons or badges */
  actions?: ReactNode;
};

/**
 * Reusable PageHeader with the signature royal-blue-to-gold underline accent.
 */
export function PageHeader({
  title,
  titleId,
  eyebrow,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <header className="page-header">
      <div>
        {eyebrow && <p className="page-header-eyebrow">{eyebrow}</p>}
        <h1 className="page-header-title" id={titleId}>
          {title}
        </h1>
        {description && (
          <div className="page-header-description">{description}</div>
        )}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  );
}
