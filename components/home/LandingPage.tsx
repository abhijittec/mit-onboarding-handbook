'use client';

import Image from 'next/image';
import {
  CHAPTERS,
  pageImageUrl,
  TOTAL_PAGES,
} from '@/data/handbookPages';
import {
  BTECH_PROGRAMS,
  DUAL_DEGREE_PROGRAMS,
  FEATURE_HIGHLIGHTS,
  LANDING_COPY,
  READER_FEATURES,
  STAT_HIGHLIGHTS,
} from '@/data/handbookContent';
import { useBookStore } from '@/lib/bookStore';
import {
  BookOpen,
  ChevronRight,
  GraduationCap,
  Layers,
  Share2,
  Smartphone,
  Sparkles,
  ZoomIn,
} from 'lucide-react';

const READER_ICONS = [BookOpen, Layers, ZoomIn, Smartphone] as const;

export function LandingPage() {
  const setView = useBookStore((s) => s.setView);
  const setPage = useBookStore((s) => s.setPage);

  const openReader = (page = 1) => {
    setPage(page);
    setView('reader');
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 border-b border-brand-mist/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Image
            src="/images/mahe-logo.png"
            alt="MAHE Bengaluru"
            width={160}
            height={48}
            className="h-9 w-auto"
            priority
          />
          <button type="button" onClick={() => openReader(1)} className="btn-orange !px-5 !py-2.5 !text-sm">
            <BookOpen className="h-4 w-4" />
            Read Now
          </button>
        </div>
      </header>

      <section className="relative overflow-hidden bg-hero-clean">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-flip-blue-light px-4 py-1.5 text-sm font-medium text-flip-blue">
              <Sparkles className="h-4 w-4" />
              {LANDING_COPY.badge}
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-flip-navy sm:text-5xl lg:text-[3.25rem]">
              {LANDING_COPY.title}
              <span className="mt-1 block text-brand-orange">{LANDING_COPY.titleAccent}</span>
            </h1>
            <p className="mt-4 text-base font-medium italic text-brand-maroon/80">
              &ldquo;{LANDING_COPY.tagline}&rdquo;
            </p>
            <p className="mt-5 text-lg leading-relaxed text-brand-slate">
              {LANDING_COPY.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button type="button" onClick={() => openReader(1)} className="btn-flip">
                <BookOpen className="h-5 w-5" />
                {LANDING_COPY.ctaPrimary}
              </button>
              <button type="button" onClick={() => openReader(7)} className="btn-flip-outline">
                {LANDING_COPY.ctaSecondary}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-6 text-sm text-brand-slate">
              Published {new Date('2026-06-23').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              · Free · No login required
            </p>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-flip-blue/10 blur-3xl" />
              <div className="relative flex shadow-book">
                <div className="book-page-left relative aspect-[707/1000] w-36 overflow-hidden rounded-l-sm bg-white sm:w-44 md:w-52">
                  <Image src={pageImageUrl(1)} alt="Handbook cover" fill className="object-cover object-top" priority />
                </div>
                <div className="book-page-right relative aspect-[707/1000] w-36 overflow-hidden rounded-r-sm bg-white sm:w-44 md:w-52">
                  <Image src={pageImageUrl(2)} alt="Handbook page 2" fill className="object-cover object-top" priority />
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-flip-navy px-4 py-1.5 text-xs font-medium text-white shadow-lg">
                {TOTAL_PAGES} pages · flip to explore
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats from extracted handbook data */}
      <section className="border-y border-brand-mist bg-white py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 sm:grid-cols-3 lg:grid-cols-5">
          {STAT_HIGHLIGHTS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-3xl font-bold text-flip-blue">{value}</p>
              <p className="mt-1 text-sm text-brand-slate">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What's inside — from JSON sections */}
      <section className="border-b border-brand-mist bg-slate-50/50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-2xl font-bold text-flip-navy sm:text-3xl">
            What&apos;s inside the handbook
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-brand-slate">
            Structured content extracted from the official PDF — regulations, platforms,
            curricula, and student services in one place.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {FEATURE_HIGHLIGHTS.map(({ title, description }) => (
              <div key={title} className="rounded-xl border border-brand-mist bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-flip-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B.Tech programs list */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-flip-navy sm:text-3xl">
                Undergraduate programs
              </h2>
              <p className="mt-2 max-w-2xl text-brand-slate">
                Full semester-wise curricula for every branch offered at MIT Bengaluru
                in {LANDING_COPY.badge.split('·')[1]?.trim()}.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-brand-mist bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-flip-blue">
                B.Tech. programs
              </h3>
              <ul className="mt-4 space-y-2">
                {BTECH_PROGRAMS.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-brand-ink">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-brand-mist bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-flip-blue">
                Dual-degree tracks
              </h3>
              <ul className="mt-4 space-y-2">
                {DUAL_DEGREE_PROGRAMS.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-brand-ink">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-maroon" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Reader experience */}
      <section className="border-y border-brand-mist bg-slate-50/50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-2xl font-bold text-flip-navy sm:text-3xl">
            A comfortable reading experience
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-brand-slate">
            Designed for students and parents — browse the full handbook without
            downloading a PDF.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {READER_FEATURES.map(({ title, description }, i) => {
              const Icon = READER_ICONS[i];
              return (
                <div key={title} className="rounded-xl border border-brand-mist bg-white p-6 text-center shadow-sm">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-flip-blue-light text-flip-blue">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-flip-navy">{title}</h3>
                  <p className="mt-2 text-sm text-brand-slate">{description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter gallery */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold text-flip-navy">
                Browse by chapter
              </h2>
              <p className="mt-2 text-brand-slate">
                {CHAPTERS.length} sections · {TOTAL_PAGES} pages · jump to any topic
              </p>
            </div>
            <button type="button" onClick={() => openReader(1)} className="btn-flip-outline !text-sm">
              Start from cover
            </button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => openReader(ch.startPage)}
                className="group flip-card text-left"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={pageImageUrl(ch.startPage)}
                    alt={ch.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-1"
                    style={{ backgroundColor: ch.color }}
                  />
                  <div className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-1 text-xs font-bold shadow-sm">
                    pp. {ch.startPage}–{ch.endPage}
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-lg">{ch.icon}</span>
                  <h3 className="mt-1 font-semibold text-flip-navy group-hover:text-flip-blue">
                    {ch.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-brand-slate">{ch.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-flip-navy px-6 py-16 text-center text-white">
        <Share2 className="mx-auto h-10 w-10 text-brand-orange" />
        <h2 className="mt-4 font-display text-3xl font-bold">Your official orientation guide</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/70">
          From credit requirements and SLCM login to exam rules and parent helpline numbers —
          everything you need for {LANDING_COPY.badge.split('·')[1]?.trim()} is here.
        </p>
        <button type="button" onClick={() => openReader(1)} className="btn-orange mt-8">
          <BookOpen className="h-5 w-5" />
          {LANDING_COPY.ctaPrimary}
        </button>
        <p className="mt-10 text-xs text-white/40">{LANDING_COPY.footnote}</p>
      </section>
    </div>
  );
}
