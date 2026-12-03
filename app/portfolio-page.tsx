import {
  Button,
  Column,
  Grid,
  Header,
  HeaderGlobalBar,
  HeaderMenuItem,
  HeaderName,
  HeaderNavigation,
  Link,
  SkipToContent,
} from "@carbon/react";
import { ArrowUp, ArrowUpRight, Terminal } from "@carbon/icons-react";
import NextLink from "next/link";
import { copy, languages, type Locale } from "./locales";
import { ProjectRow } from "./project-row";
import { githubProfile, projects } from "./projects";
import { ThemeToggle } from "./theme-toggle";
import { WorkspacePath } from "./workspace-path";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const alternateLocale = locale === "pt-BR" ? "en" : "pt-BR";
  const alternate = languages[alternateLocale];

  return (
    <>
      <Header aria-label="Defalt" className="portfolio-header">
        <SkipToContent href="#conteudo">{labels.skipToContent}</SkipToContent>
        <HeaderName href="#topo" prefix="">
          <Terminal size={20} aria-hidden="true" />
          Defalt
        </HeaderName>
        <HeaderNavigation aria-label={labels.navigation}>
          <HeaderMenuItem href="#projetos">{labels.projects}</HeaderMenuItem>
        </HeaderNavigation>
        <HeaderGlobalBar>
          <Link className="portfolio-header__github" href={githubProfile}>
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <nav className="portfolio-header__language" aria-label={labels.language}>
            <NextLink
              className="cds--link"
              href={alternate.href}
              hrefLang={alternateLocale}
              lang={alternateLocale}
              aria-label={`${alternate.name} (${alternate.code})`}
              prefetch={false}
            >
              {alternate.code}
            </NextLink>
          </nav>
          <ThemeToggle enableLight={labels.enableLight} enableDark={labels.enableDark} />
        </HeaderGlobalBar>
      </Header>

      <main id="conteudo" tabIndex={-1}>
        <Grid className="portfolio-grid">
          <Column sm={4} md={8} lg={16}>
            <section className="hero" aria-labelledby="hero-title">
              <WorkspacePath showLinux={labels.showLinuxPath} showWindows={labels.showWindowsPath} />
              <h1 id="hero-title">Defalt</h1>
              <p className="hero__description">{labels.bio}</p>
              <Button href="#projetos">{labels.explore}</Button>
            </section>
            <section className="projects" id="projetos" aria-labelledby="projects-title">
              <h2 id="projects-title">{labels.projects}</h2>
              {projects.map((project) => (
                <ProjectRow key={project.id} project={project} locale={locale} />
              ))}
            </section>
          </Column>
        </Grid>
      </main>

      <footer className="site-footer">
        <Grid className="portfolio-grid">
          <Column sm={4} md={8} lg={16} className="site-footer__row">
            <code>{'println("Hello, world!")'}</code>
            <Link href="#topo">
              {labels.backToTop} <ArrowUp size={16} aria-hidden="true" />
            </Link>
          </Column>
        </Grid>
      </footer>
    </>
  );
}
