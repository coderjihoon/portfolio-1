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
      title: "프로젝트를 찾을 수 없습니다",
    };
  }

  return {
    title: `${project.title} | Jiho Han`,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} | Jiho Han`,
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
  const statusLabel =
    project.status === "restricted"
      ? "비공개"
      : project.status === "coming-soon"
        ? "업데이트 예정"
        : "공개";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNavPill items={navItems} />

      <main className="mx-auto w-full max-w-[1180px] space-y-10 px-4 pb-20 pt-10">
        <header className="space-y-5">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">프로젝트</Badge>
            <Badge variant="outline" className="capitalize">
              {statusLabel}
            </Badge>
          </div>

          <h1 className="text-5xl font-semibold tracking-tight">{project.title}</h1>
          <p className="max-w-3xl text-lg text-muted-foreground">{project.subtitle}</p>

          <div className="grid gap-3 sm:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">역할</CardTitle>
              </CardHeader>
              <CardContent>{project.role}</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">기간</CardTitle>
              </CardHeader>
              <CardContent>{project.timeline}</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">팀 구성</CardTitle>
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
              <CardTitle>비공개 케이스 스터디</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                이 프로젝트는 기밀 정보가 포함되어 있어 일부 내용만 공개되어 있습니다. 요청하시면 별도 미팅에서 추가 설명을 드릴 수 있습니다.
              </p>
              <Button asChild>
                <Link href="/#Contact">열람 문의하기</Link>
              </Button>
            </CardContent>
          </Card>
        ) : isComingSoon ? (
          <Card>
            <CardHeader>
              <CardTitle>업데이트 예정</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>이 프로젝트는 현재 진행 중이며, 전체 케이스 스터디는 준비가 끝나는 대로 공개될 예정입니다.</p>
              <Button asChild variant="outline">
                <Link href="/work">프로젝트 목록으로</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight">프로젝트 배경</h2>
              <p className="text-muted-foreground">{project.context}</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight">성과</h2>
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
              <h2 className="text-3xl font-semibold tracking-tight">진행 과정</h2>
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
              <h2 className="text-3xl font-semibold tracking-tight">결과</h2>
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
