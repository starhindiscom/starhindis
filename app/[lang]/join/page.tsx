import { notFound } from 'next/navigation';
import { Link } from '@/components/ui/link';
import { StarLogo, Wordmark } from '@/components/Logo';
import { LANGUAGES, getLanguageBySubdomain, RTL_LANGUAGES, getLanguageDomain, getMainDomain } from '@/lib/languages';
import { languageMetadata } from '@/lib/seo';

export const dynamicParams = true;

export async function generateStaticParams() {
  return LANGUAGES.filter((l) => l.enabled).map((lang) => ({
    lang: lang.languageCode,
  }));
}

export const metadata = async ({ params }: { params: { lang: string } }) => {
  const lang = getLanguageBySubdomain(params.lang);
  if (!lang) return notFound();

  return {
    ...languageMetadata(lang.languageCode),
    title: `Join ${lang.nativeStarHindisName} | Star Hindis`,
    description: `${lang.content.join.heading} — ${lang.languageName}`,
    alternates: {
      canonical: `${getLanguageDomain(lang.subdomain)}/join`,
    },
  };
}

export default function JoinPage({ params }: { params: { lang: string } }) {
  const language = getLanguageBySubdomain(params.lang);
  if (!language) return notFound();

  const isRTL = language.rtl === 'rtl';
  const mainDomain = getMainDomain();
  const dirClass = isRTL ? 'rtl' : '';

  return (
    <div className={'min-h-screen flex flex-col ' + dirClass}>
      <nav className="sticky top-0 z-50 border-b border-white/50 bg-white/70 backdrop-blur-md">
        <div className="container-section">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3">
              <StarLogo size={28} className="drop-shadow-[0_0_12px_rgba(168,85,247,0.5)]" />
              <span className="font-display font-bold text-xl text-brand-600 tracking-tight">
                {language.nativeStarHindisName}
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              {[
                { label: 'Home', href: '/' },
                { label: 'Channels', href: '/channels' },
              ].map((item) => (
                <Link key={item.label} href={item.href} className="transition-colors hover:text-brand-600">
                  {item.label}
                </Link>
              ))}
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
        <section className="py-20 md:py-32">
          <div className="container-section">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-600 border border-brand-100 mb-8">
                🎯 {language.content.join.heading}
              </div>

              <h1 className="font-display font-bold text-4xl md:text-5xl text-gray-900 tracking-tight mb-6">
                {language.content.join.heading}
              </h1>

              <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto">
                {language.content.join.subheading}
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-gray-100 bg-white p-8 text-left">
                  <h3 className="font-bold text-gray-900 mb-3">Join as Creator</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Create content in your language and grow across the Star Hindis network.
                  </p>
                  <Link
                    href="/join/creator"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-0.5"
                  >
                    Apply as Creator
                  </Link>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-8 text-left">
                  <h3 className="font-bold text-gray-900 mb-3">Register Business</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Connect with sponsors through the Brand Portal and monetize your content.
                  </p>
                  <Link
                    href="/join/business"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-0.5"
                  >
                    Register Business
                  </Link>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-8 text-left">
                  <h3 className="font-bold text-gray-900 mb-3">Join as Professional</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Share your professional skills with the Star Hindis community.
                  </p>
                  <Link
                    href="/join/professional"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-0.5"
                  >
                    Apply as Professional
                  </Link>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-8 text-left">
                  <h3 className="font-bold text-gray-900 mb-3">Join as Student</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Learn digital skills and build your career with Star Hindis Academy.
                  </p>
                  <Link
                    href="/join/student"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-0.5"
                  >
                    Apply as Student
                  </Link>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-8 text-left">
                  <h3 className="font-bold text-gray-900 mb-3">Become a Partner</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Partner with Star Hindis for sponsorships and collaborations.
                  </p>
                  <Link
                    href="/join/partner"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-0.5"
                  >
                    Become a Partner
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Return to main network */}
        <section className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="container-section">
            <div className="text-center mb-8">
              <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 mb-3">
                Star Hindis Network
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Visit the main Star Hindis network for the full ecosystem experience.
              </p>
            </div>
            <div className="flex justify-center">
              <Link
                href={mainDomain}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gray-200 bg-white text-gray-900 font-bold shadow-sm transition-all hover:bg-gray-100 hover:-translate-y-0.5"
              >
                Visit starhindis.com
              </Link>
            </div>
          </div>
        </section>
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
