import { notFound } from 'next/navigation';
import { Link } from '@/components/ui/link';
import { StarLogo, Wordmark } from '@/components/Logo';
import { LANGUAGES, getLanguageBySubdomain, RTL_LANGUAGES, getLanguageDomain, getMainDomain } from '@/lib/languages';
import { languageMetadata } from '@/lib/seo';

const MEMBERSHIP_FIELDS: Record<
  string,
  {
    heading: string;
    description: string;
    fields: Array<{
      name: string;
      label: string;
      type: string;
      placeholder: string;
      required: boolean;
    }>;
  }
> = {
  creator: {
    heading: 'Creator Application',
    description: 'Apply to become a creator on the Star Hindis network.',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: true },
      { name: 'location', label: 'City / State', type: 'text', placeholder: 'Your city and state', required: true },
      { name: 'skills', label: 'Skills', type: 'text', placeholder: 'e.g. video editing, content writing', required: false },
      { name: 'preferredLanguage', label: 'Preferred Language', type: 'text', placeholder: 'Your preferred content language', required: false },
      { name: 'portfolio', label: 'Portfolio URL', type: 'url', placeholder: 'https://your-portfolio.com', required: false },
      { name: 'experience', label: 'Experience', type: 'text', placeholder: 'Years of experience', required: false },
      { name: 'availability', label: 'Availability', type: 'text', placeholder: 'Hours per week', required: false },
    ],
  },
  business: {
    heading: 'Business Registration',
    description: 'Register your business with Star Hindis Brand Portal.',
    fields: [
      { name: 'name', label: 'Contact Person Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: true },
      { name: 'location', label: 'City / State', type: 'text', placeholder: 'Your city and state', required: true },
      { name: 'businessName', label: 'Business Name', type: 'text', placeholder: 'Your business name', required: true },
      { name: 'businessCategory', label: 'Business Category', type: 'text', placeholder: 'e.g. Technology, Education', required: false },
      { name: 'website', label: 'Website URL', type: 'url', placeholder: 'https://your-business.com', required: false },
      { name: 'businessDescription', label: 'Business Description', type: 'text', placeholder: 'Describe your business', required: false },
    ],
  },
  professional: {
    heading: 'Professional Application',
    description: 'Share your professional skills with the Star Hindis community.',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: true },
      { name: 'location', label: 'City / State', type: 'text', placeholder: 'Your city and state', required: true },
      { name: 'profession', label: 'Profession', type: 'text', placeholder: 'Your profession', required: true },
      { name: 'experience', label: 'Experience', type: 'text', placeholder: 'Years of experience', required: false },
      { name: 'portfolio', label: 'Portfolio URL', type: 'url', placeholder: 'https://your-portfolio.com', required: false },
    ],
  },
  student: {
    heading: 'Student Application',
    description: 'Learn digital skills and build your career with Star Hindis Academy.',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: true },
      { name: 'location', label: 'City / State', type: 'text', placeholder: 'Your city and state', required: true },
      { name: 'educationLevel', label: 'Education Level', type: 'text', placeholder: 'e.g. High School, Graduate', required: true },
      { name: 'institution', label: 'Institution', type: 'text', placeholder: 'Your school or college', required: true },
      { name: 'skills', label: 'Skills / Interests', type: 'text', placeholder: 'e.g. coding, design, marketing', required: false },
    ],
  },
  partner: {
    heading: 'Partner Application',
    description: 'Partner with Star Hindis for sponsorships and collaborations.',
    fields: [
      { name: 'name', label: 'Contact Person Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: true },
      { name: 'location', label: 'City / State', type: 'text', placeholder: 'Your city and state', required: true },
      { name: 'organization', label: 'Organization Name', type: 'text', placeholder: 'Your organization name', required: true },
      { name: 'partnershipType', label: 'Partnership Type', type: 'text', placeholder: 'e.g. Sponsorship, Collaboration', required: false },
      { name: 'website', label: 'Website URL', type: 'url', placeholder: 'https://your-org.com', required: false },
      { name: 'message', label: 'Message', type: 'text', placeholder: 'Your message to Star Hindis', required: false },
    ],
  },
};

export const dynamicParams = true;

export async function generateStaticParams() {
  const types = ['creator', 'business', 'professional', 'student', 'partner'];
  return LANGUAGES.filter((l) => l.enabled).flatMap((lang) =>
    types.map((type) => ({
      lang: lang.languageCode,
      type,
    }))
  );
}

export const metadata = async ({ params }: { params: { lang: string; type: string } }) => {
  const lang = getLanguageBySubdomain(params.lang);
  if (!lang) return notFound();

  const config = MEMBERSHIP_FIELDS[params.type];
  if (!config) return notFound();

  return {
    ...languageMetadata(lang.languageCode),
    title: `${config.heading} | Star Hindis`,
    description: config.description,
    alternates: {
      canonical: `${getLanguageDomain(lang.subdomain)}/join/${params.type}`,
    },
  };
}

export default function JoinTypePage({ params }: { params: { lang: string; type: string } }) {
  const language = getLanguageBySubdomain(params.lang);
  if (!language) return notFound();

  const config = MEMBERSHIP_FIELDS[params.type];
  if (!config) return notFound();

  const isRTL = language.rtl === 'rtl';
  const mainDomain = getMainDomain();
  const joinUrl = `https://formspree.io/f/join-${language.languageCode}-${params.type}`;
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
                { label: 'Join', href: '/join' },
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
            <div className="max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-600 border border-brand-100 mb-8">
                📝 {config.heading}
              </div>

              <h1 className="font-display font-bold text-3xl md:text-4xl text-gray-900 tracking-tight mb-6">
                {config.heading}
              </h1>

              <p className="text-lg text-gray-600 mb-10">{config.description}</p>

              <form
                action={joinUrl}
                method="POST"
                className="space-y-6"
                encType="application/x-www-form-urlencoded"
              >
                {/* Hidden fields for language context */}
                <input type="hidden" name="languageCode" value={language.languageCode} />
                <input type="hidden" name="languageName" value={language.languageName} />
                <input type="hidden" name="subdomain" value={language.subdomain} />
                <input type="hidden" name="membershipType" value={params.type} />
                <input type="hidden" name="timestamp" value={new Date().toISOString()} />
                <input type="hidden" name="consent" value="true" />

                {/* Honeypot field */}
                <div style={{ display: 'none' }}>
                  <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                {config.fields.map((field) => (
                  <div key={field.name} className="space-y-2">
                    <label
                      htmlFor={field.name}
                      className="text-xs font-medium text-gray-600 uppercase tracking-wider flex items-center gap-1"
                    >
                      {field.label}
                      {field.required && <span className="text-red-500 ml-0.5">*</span>}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      required={field.required}
                      minLength={2}
                      maxLength={200}
                      pattern={field.type === 'email' ? '^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$' : undefined}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                      placeholder={field.placeholder}
                    />
                  </div>
                ))}

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-brand-600 text-white font-bold shadow-xl shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-0.5 text-lg"
                >
                  Submit Application
                </button>
              </form>

              <p className="mt-6 text-xs text-gray-500 text-center max-w-md mx-auto">
                By submitting, you agree to the Star Hindis terms and privacy policy. Your data is used only for
                application processing and will not be shared with third parties.
              </p>
            </div>
          </div>
        </section>

        {/* Return to main network */}
        <section className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="container-section">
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
