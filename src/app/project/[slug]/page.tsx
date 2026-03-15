import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projectMap, projects } from "@/content/projects";
import { navItems } from "@/content/site";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TopNavPill } from "@/components/ui/top-nav-pill";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectMap.get(slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: `${project.title} | Jonny Czar`,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} | Jonny Czar`,
      description: project.subtitle,
      images: [project.heroImageSrc],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectMap.get(slug);

  if (!project) {
    notFound();
  }

  const isRestricted = project.status === "restricted";
  const isComingSoon = project.status === "coming-soon";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNavPill items={navItems} />

      <main className="mx-auto w-full max-w-[1180px] space-y-10 px-4 pb-20 pt-10">
        <header className="space-y-5">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Project</Badge>
            <Badge variant="outline" className="capitalize">
              {project.status.replace("-", " ")}
            </Badge>
          </div>

          <h1 className="text-5xl font-semibold tracking-tight">{project.title}</h1>
          <p className="max-w-3xl text-lg text-muted-foreground">{project.subtitle}</p>

          <div className="grid gap-3 sm:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">Role</CardTitle>
              </CardHeader>
              <CardContent>{project.role}</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">Timeline</CardTitle>
              </CardHeader>
              <CardContent>{project.timeline}</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">Team</CardTitle>
              </CardHeader>
              <CardContent>{project.team}</CardContent>
            </Card>
          </div>
        </header>

        <div className="overflow-hidden rounded-2xl border border-border">
          <Image
            src={project.heroImageSrc}
            alt={project.heroImageAlt}
            width={1200}
            height={700}
            loading="eager"
            className="h-auto w-full object-cover"
          />
        </div>

        {isRestricted ? (
          <Card>
            <CardHeader>
              <CardTitle>Restricted Case Study</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                This project contains confidential details. I can share additional context in a private walkthrough.
              </p>
              <Button asChild>
                <Link href="/#Contact">Contact for Access</Link>
              </Button>
            </CardContent>
          </Card>
        ) : isComingSoon ? (
          <Card>
            <CardHeader>
              <CardTitle>Coming Soon</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>This project is currently in progress. The full case study will be published soon.</p>
              <Button asChild variant="outline">
                <Link href="/work">Back to Work</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight">Context</h2>
              <p className="text-muted-foreground">{project.context}</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight">Impact</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {project.impact.map((metric) => (
                  <Card key={metric.label}>
                    <CardHeader>
                      <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">{metric.label}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-2xl font-semibold">{metric.value}</CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight">Process</h2>
              <ol className="space-y-3">
                {project.process.map((step, index) => (
                  <li key={step} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-muted-foreground">
                    <span className="text-sm font-semibold text-foreground">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight">Outcome</h2>
              <p className="text-muted-foreground">{project.outcome}</p>
            </section>
          </>
        )}

        <section className="pt-4">
          {project.ctaExternal ? (
            <a href={project.ctaHref} target="_blank" rel="noreferrer noopener">
              <Button size="lg">{project.ctaLabel}</Button>
            </a>
          ) : (
            <Button asChild size="lg">
              <Link href={project.ctaHref}>{project.ctaLabel}</Link>
            </Button>
          )}
        </section>
      </main>
    </div>
  );
}
