import { Link } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BasePageLayout } from "@/layouts/BasePageLayout";

/**
 * TemplatePage (Base Page Starter)
 *
 * Copy this file when creating any new page for your hackathon project
 * (e.g., Dashboard, Analytics, Submissions, Profile, Settings).
 *
 * It automatically inherits:
 * - Sticky dark-navy header & footer via `BasePageLayout`
 * - `ref-enter` page entrance animation (0.45s cubic-bezier(0.2, 0.8, 0.2, 1))
 * - `PageHeader` with royal-blue-to-gold accent bar
 * - Consistent `Card`, `Badge`, and `Button` primitives
 */
export function TemplatePage() {
  return (
    <BasePageLayout variant="page">
      <div className="template-page-container">
        <PageHeader
          eyebrow="Page Eyebrow / Section"
          title="Custom Page Template"
          description="Replace this header and the placeholder cards below with your project-specific feature UI."
          actions={
            <>
              <Button variant="outline" size="sm" render={<Link to="/" />}>
                <ArrowLeft aria-hidden="true" />
                Back to Landing
              </Button>
              <Button size="sm">
                <Plus aria-hidden="true" />
                Primary Action
              </Button>
            </>
          }
        />

        {/* 3-Column KPI / Summary Card Row */}
        <section className="template-grid-3" aria-label="Summary metrics">
          <Card className="template-metric-card">
            <CardHeader>
              <CardTitle>Metric Placeholder 1</CardTitle>
              <CardDescription>Short context label</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="template-metric-value">00</p>
            </CardContent>
          </Card>

          <Card className="template-metric-card">
            <CardHeader>
              <CardTitle>Metric Placeholder 2</CardTitle>
              <CardDescription>Short context label</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="template-metric-value">00</p>
            </CardContent>
          </Card>

          <Card className="template-metric-card">
            <CardHeader>
              <CardTitle>Metric Placeholder 3</CardTitle>
              <CardDescription>Short context label</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="template-metric-value">00%</p>
            </CardContent>
          </Card>
        </section>

        {/* 2-Column Main Content & Side Panel Grid */}
        <section className="template-grid-2" aria-label="Content sections">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Primary Content Panel</CardTitle>
                <Badge variant="secondary">Placeholder</Badge>
              </div>
              <CardDescription>
                Drop a table, form, chart, or feed component here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="template-placeholder-box">
                <div>
                  <strong>Main Feature Area</strong>
                  <p className="mt-1 text-xs">
                    Connect your state, form, or data visualization here.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Secondary / Details Panel</CardTitle>
                <Badge variant="outline">Optional</Badge>
              </div>
              <CardDescription>
                Use for filters, activity timeline, or AI insights.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="template-placeholder-box">
                <div>
                  <strong>Supporting Details</strong>
                  <p className="mt-1 text-xs">
                    Ideal for contextual actions, status badges, or previews.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </BasePageLayout>
  );
}
