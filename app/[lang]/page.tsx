import { notFound } from 'next/navigation';
import { Link } from '@/components/ui/link';
import { StarLogo, Wordmark } from '@/components/Logo';
import { LANGUAGES, getLanguageBySubdomain, getLanguageDomain, getMainDomain } from '@/lib/languages';
import { languageMetadata } from '@/lib/seo';
import { YouTubeIntro } from '@/components/YouTubeIntro';
import { SocialGrid } from '@/components/SocialGrid';
import { CTASection } from '@/components/CTASection';
import { JoinCards } from '@/components/JoinCards';
import { BrandLink } from '@/components/BrandLink';
import { Globe, ArrowRight } from 'lucide-react';

export const dynamicParams = true;

export async function generateStaticParams() {
  return LANGUAGES.filter((l) => l.enabled).map((lang) => ({
    lang: lang.languageCode,
  }));
}

export const metadata = async ({ params }: { params: { lang: string } }) => {
  const lang = getLanguageBySubdomain(params.lang);
  if (!lang) return notFound();
  return languageMetadata(lang.languageCode);
};

export default function LanguageHomePage({ params }: { params: { lang: string } }) {
  const language = getLanguageBySubdomain(params.lang);
  if (!language) return notFound();

  const isRTL = language.rtl === 'rtl';
  const mainDomain = getMainDomain();
  const dirClass = isRTL ? 'rtl' : '';

  return (
    <div className={'min-h-screen flex flex-col ' + dirClass}>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/50 bg-white/70 backdrop-blur-md">
        <div className="container-section">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3">
              <StarLogo size={28} className="drop-shadow-[0_0_12px_rgba(168,85,247,0.5)]" />
              <div className="hidden md:flex flex-col items-start leading-tight">
                <Wordmark language={language.languageCode} className="text-xl text-brand-600" />
                <span className="text-xs text-gray-500 font-medium tracking-wide uppercase">
                  Digital Media Ecosystem
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              {[
                { label: 'Home', href: '/' },
                { label: 'Channels', href: '/channels' },
                { label: 'Academy', href: '/academy' },
                { label: 'Join', href: '/join' },
              ].map((item) => (
                <Link key={item.label} href={item.href} className="transition-colors hover:text-brand-600">
                  {item.label}
                </Link>
              ))}
              <Link
                href="/creator"
                className="text-brand-600 hover:text-brand-700 font-semibold underline underline-offset-4"
              >
                Join as Creator
              </Link>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 bg-white text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors">
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">{language.languageCode.toUpperCase()}</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/plans"
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-600 text-white text-sm font-semibold shadow-xl shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-0.5 hover:scale-[1.02]"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_20%,_rgba(168,85,247,0.12)_0%,_transparent_55%)] -z-10" />
          <div className="container-section relative pt-20 pb-24 md:pt-32 md:pb-32 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-600 border border-brand-100 mb-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500" />
              </span>
              🚀 {language.content.hero.heading}
            </div>

            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-purple-900 flex items-center justify-center shadow-xl shadow-brand-500/40">
                <StarLogo size={40} />
              </div>
            </div>

            <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 tracking-tight leading-tight mb-6">
              {language.content.hero.heading}
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              {language.content.hero.subheading}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
              <a
                href="/join"
                className="px-8 py-4 rounded-full bg-brand-600 text-white text-lg font-semibold shadow-xl shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-1 hover:scale-[1.02] flex items-center gap-2"
              >
                {language.content.hero.ctaJoin}
              </a>
              {language.introductionVideoId ? (
                <button
                  className="px-8 py-4 rounded-full border border-gray-200 bg-white text-gray-900 text-lg font-semibold shadow-sm transition-all hover:bg-gray-50 hover:-translate-y-1"
                  onClick={() => {
                    const el = document.getElementById('intro-video');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {language.content.hero.ctaWatch}
                </button>
              ) : null}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-start justify-center text-left">
              <div className="flex items-center gap-2">
                <span className="text-brand-600">★</span>
                <div className="text-3xl font-bold text-brand-600 font-display">31+</div>
              </div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Channels</div>
              <div className="flex items-center gap-2">
                <span className="text-brand-600">🌍</span>
                <div className="text-3xl font-bold text-brand-600 font-display">24+</div>
              </div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Languages</div>
            </div>
          </div>
        </section>

        {/* YouTube Introduction Video */}
        {language.introductionVideoId ? (
          <YouTubeIntro
            videoId={language.introductionVideoId}
            title={language.content.hero.heading}
            intro={language.content.about.body}
            ctaText={language.content.hero.ctaWatch}
          />
        ) : (
          <section className="py-20 border-y border-gray-100 bg-white" id="intro-video">
            <div className="container-section">
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 md:p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl">🎬</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-3">Introduction video coming soon</h3>
                <p className="text-gray-600 max-w-lg mx-auto">
                  The official introduction video for {language.nativeStarHindisName} will be available shortly.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Social Identities */}
        <SocialGrid language={language} />

        {/* Join Section - Conversion Funnel */}
        <JoinCards language={language} />

        {/* CTA Section */}
        <CTASection language={language} />

        {/* Brand Link - Return to Main Network */}
        <BrandLink mainDomain={mainDomain} language={language} />
      </main>

      <footer className="border-t border-gray-100 bg-gray-900 text-gray-300 py-12">
        <div className="container-section">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <span>© {new Date().getFullYear()} Star Hindis Foundation</span>
              <span className="text-gray-600">·</span>
              <span>All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://www.ishaaq.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-400 hover:text-brand-300 transition-colors"
              >
                Founder: Mohammad Ishaq
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
