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
            <p className="text-sm uppercase tracking-wide text-muted-foreground">Case Studies</p>
            <h2 className="text-4xl font-semibold tracking-tight">Selected Work</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {caseStudies.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1424px] space-y-6 px-4 py-10">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">Articles</p>
            <h2 className="text-4xl font-semibold tracking-tight">Writing and Insights</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {articles.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1424px] space-y-6 px-4 py-10">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">Side Projects</p>
            <h2 className="text-4xl font-semibold tracking-tight">Independent Builds</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {sideProjects.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1424px] space-y-6 px-4 py-10">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">Events</p>
            <h2 className="text-4xl font-semibold tracking-tight">Talks and Community</h2>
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
