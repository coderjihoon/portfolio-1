import { contactConfig, companyLogos, heroContent, highlights, navItems, socialLinks, workCards } from "@/content/site";

import { CompaniesStrip } from "@/components/ui/companies-strip";
import { ContactForm } from "@/components/ui/contact-form";
import { Hero } from "@/components/ui/hero";
import { HighlightGrid } from "@/components/ui/highlight-grid";
import { SocialStrip } from "@/components/ui/social-strip";
import { TopNavPill } from "@/components/ui/top-nav-pill";
import { WorkCard } from "@/components/ui/work-card";

const caseStudies = workCards.filter((item) => item.category === "case-study").slice(0, 6);
const articles = workCards.filter((item) => item.category === "article");
const sideProjects = workCards.filter((item) => item.category === "side-project");
const events = workCards.filter((item) => item.category === "event");

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNavPill items={navItems} isHome />

      <main>
        <Hero hero={heroContent} socials={socialLinks} />
        <CompaniesStrip items={companyLogos} />
        <HighlightGrid items={highlights} />

        <section className="mx-auto w-full max-w-[1424px] space-y-6 px-4 py-12" id="work-home">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">케이스 스터디</p>
            <h2 className="text-4xl font-semibold tracking-tight">주요 프로젝트</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {caseStudies.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1424px] space-y-6 px-4 py-10">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">아티클</p>
            <h2 className="text-4xl font-semibold tracking-tight">글과 인사이트</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {articles.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1424px] space-y-6 px-4 py-10">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">사이드 프로젝트</p>
            <h2 className="text-4xl font-semibold tracking-tight">개인 프로젝트</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {sideProjects.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1424px] space-y-6 px-4 py-10">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">강연 및 활동</p>
            <h2 className="text-4xl font-semibold tracking-tight">강연과 커뮤니티</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {events.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <SocialStrip links={socialLinks} />
        <ContactForm title={contactConfig.title} subtitle={contactConfig.subtitle} />
      </main>
    </div>
  );
}
