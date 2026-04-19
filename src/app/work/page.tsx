import type { Metadata } from "next";

import { navItems, workCards, workSections } from "@/content/site";

import { TopNavPill } from "@/components/ui/top-nav-pill";
import { WorkCard } from "@/components/ui/work-card";
import { WorkSidebar } from "@/components/ui/work-sidebar";

export const metadata: Metadata = {
  title: "프로젝트 | Jiho Han",
  description: "케이스 스터디, 아티클, 사이드 프로젝트를 한눈에 볼 수 있는 프로젝트 아카이브입니다.",
};

export default function WorkPage() {
  const categoryLabels = {
    "case-study": "케이스 스터디",
    article: "아티클",
    "side-project": "사이드 프로젝트",
    event: "강연 및 활동",
  } as const;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNavPill items={navItems} />

      <main className="mx-auto w-full max-w-[1424px] px-4 pb-20 pt-10 lg:px-6">
        <header className="mb-8 space-y-3">
          <p className="text-sm uppercase tracking-wide text-muted-foreground">프로젝트</p>
          <h1 className="text-5xl font-semibold tracking-tight">케이스 스터디, 아티클, 사이드 프로젝트</h1>
          <p className="max-w-3xl text-muted-foreground">
            핀테크, 커머스, 콘텐츠, 교육 분야를 아우르는 작업을 구조적으로 정리한 프로젝트 아카이브입니다.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <WorkSidebar sections={workSections} />

          <div className="space-y-12">
            {workSections.map((section) => {
              const cards = workCards.filter((item) => item.category === section.category);

              return (
                <section id={section.id} key={section.id} className="scroll-mt-28 space-y-5">
                  <div className="space-y-1">
                    <p className="text-sm uppercase tracking-wide text-muted-foreground">{categoryLabels[section.category]}</p>
                    <h2 className="text-3xl font-semibold tracking-tight">{section.title}</h2>
                  </div>
                  <div className="grid gap-5 xl:grid-cols-2">
                    {cards.map((item) => (
                      <WorkCard key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
