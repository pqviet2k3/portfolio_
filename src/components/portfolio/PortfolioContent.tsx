'use client';

import { useTranslations } from 'next-intl';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { PortfolioButton } from '@/components/portfolio/PortfolioButton';
import { ScrollReveal } from '@/components/portfolio/ScrollReveal';
import type { PortfolioLocale } from '@/data/portfolio';
import {
  CERTIFICATIONS,
  CV_DOWNLOAD_PATH,
  EDUCATION,
  SKILL_GROUPS,
  WORK_EXPERIENCES,
} from '@/data/portfolio';

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path d="M12 4v10m0 0l3-3m-3 3L9 11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 18h16" strokeLinecap="round" />
    </svg>
  );
}

function PortfolioNavbar() {
  const t = useTranslations('Index');

  const navLinks = [
    { href: '#skills', label: t('nav_skills') },
    { href: '#experience', label: t('nav_experience') },
    { href: '#education', label: t('nav_education') },
  ] as const;

  return (
    <nav className="sticky top-0 z-50 border-b border-[#334155] bg-[#151A23]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#hero"
          className="text-lg font-semibold text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
        >
          {t('logo')}
        </a>
        <div className="flex items-center gap-4 sm:gap-6">
          <ul className="hidden gap-6 sm:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LocaleSwitcher />
        </div>
      </div>
    </nav>
  );
}

function PortfolioHero() {
  const t = useTranslations('Index');

  return (
    <section
      id="hero"
      className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center"
    >
      <ScrollReveal>
        <h1 className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl lg:text-8xl">
          {t('hero_name')}
        </h1>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="mt-6 max-w-3xl text-lg font-medium text-[#F8FAFC] sm:text-xl md:text-2xl">
          {t('hero_subtitle')}
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {t('hero_description')}
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.3}>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <PortfolioButton href="#experience" variant="primary">
            {t('hero_cta_primary')}
          </PortfolioButton>
          <PortfolioButton
            href={CV_DOWNLOAD_PATH}
            variant="secondary"
            download
            icon={<DownloadIcon />}
          >
            {t('hero_cta_secondary')}
          </PortfolioButton>
        </div>
      </ScrollReveal>
    </section>
  );
}

function PortfolioSkills(props: { locale: PortfolioLocale }) {
  const t = useTranslations('Index');

  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="mb-12 text-center text-3xl font-bold text-[#F8FAFC] md:text-4xl">
            {t('skills_title')}
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <ScrollReveal key={group.title.en} delay={index * 0.08}>
              <div className="h-full rounded-xl border border-[#334155] bg-[#1E293B] p-6 transition-colors hover:border-[#38BDF8]/50 hover:shadow-lg hover:shadow-[#38BDF8]/10">
                <h3 className="mb-4 text-lg font-semibold text-[#F8FAFC]">
                  {group.title[props.locale]}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[#334155] bg-[#151A23] px-3 py-1 text-sm font-medium text-[#38BDF8]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioExperience(props: { locale: PortfolioLocale }) {
  const t = useTranslations('Index');

  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="mb-12 text-center text-3xl font-bold text-[#F8FAFC] md:text-4xl">
            {t('experience_title')}
          </h2>
        </ScrollReveal>
        <div className="relative space-y-8">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 hidden w-px bg-gradient-to-b from-[#38BDF8] via-[#818CF8] to-transparent md:left-6 md:block"
          />
          {WORK_EXPERIENCES.map((job, index) => (
            <ScrollReveal key={job.company} delay={index * 0.1}>
              <article className="relative rounded-xl border border-[#334155] bg-[#1E293B] p-6 md:ml-12 md:p-8">
                <div
                  aria-hidden="true"
                  className="absolute top-8 -left-12 hidden size-4 rounded-full border-2 border-[#38BDF8] bg-[#0B0E14] md:block"
                />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#F8FAFC]">{job.company}</h3>
                    <p className="mt-1 text-sm font-medium text-[#818CF8]">
                      {job.project[props.locale]}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#334155] bg-[#151A23] px-3 py-1 text-xs font-medium text-[#38BDF8]">
                    {job.period[props.locale]}
                  </span>
                </div>
                <ul className="mt-5 space-y-3">
                  {job.achievements[props.locale].map((achievement) => (
                    <li
                      key={achievement}
                      className="flex gap-3 text-sm leading-relaxed text-[#94A3B8]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-[#38BDF8]"
                      />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioEducation(props: { locale: PortfolioLocale }) {
  const t = useTranslations('Index');

  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="mb-12 text-center text-3xl font-bold text-[#F8FAFC] md:text-4xl">
            {t('education_title')}
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <div className="h-full rounded-xl border border-[#334155] bg-[#1E293B] p-6 md:p-8">
              <h3 className="text-sm font-semibold tracking-wider text-[#38BDF8] uppercase">
                {t('education_label')}
              </h3>
              <p className="mt-4 text-xl font-bold text-[#F8FAFC]">{EDUCATION.institution}</p>
              <p className="mt-2 text-base text-[#94A3B8]">{EDUCATION.degree[props.locale]}</p>
              <p className="mt-1 text-sm text-[#818CF8]">{EDUCATION.detail[props.locale]}</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="h-full rounded-xl border border-[#334155] bg-[#1E293B] p-6 md:p-8">
              <h3 className="text-sm font-semibold tracking-wider text-[#38BDF8] uppercase">
                {t('certifications_label')}
              </h3>
              <ul className="mt-4 space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.name.en}
                    className="flex gap-3 text-sm leading-relaxed text-[#94A3B8]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-[#818CF8]"
                    />
                    {cert.name[props.locale]}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function PortfolioFooter() {
  const t = useTranslations('Index');

  return (
    <footer className="border-t border-[#334155] px-6 py-8 text-center text-sm text-[#334155]">
      {t('footer_text')}
    </footer>
  );
}

export function PortfolioContent(props: { locale: PortfolioLocale }) {
  return (
    <>
      <PortfolioNavbar />
      <main>
        <PortfolioHero />
        <PortfolioSkills locale={props.locale} />
        <PortfolioExperience locale={props.locale} />
        <PortfolioEducation locale={props.locale} />
      </main>
      <PortfolioFooter />
    </>
  );
}
