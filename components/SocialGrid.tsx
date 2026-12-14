import Link from 'next/link';
import { ExternalLink, Instagram, Facebook, MessageCircle, Mail } from 'lucide-react';

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  Instagram,
  Facebook,
  'message-circle': MessageCircle,
  Mail,
};

interface SocialGridProps {
  language: {
    youtubeUrl: string;
    facebookUrl: string | null;
    instagramUrl: string | null;
    threadsUrl: string | null;
    whatsappUrl: string | null;
    nativeStarHindisName: string;
  };
}

export function SocialGrid({ language }: SocialGridProps) {
  const socials = [
    {
      platform: 'YouTube',
      url: language.youtubeUrl,
      username: '@StarHindis',
      enabled: true,
      Icon: ExternalLink,
      label: 'YouTube',
    },
    {
      platform: 'Facebook',
      url: language.facebookUrl,
      username: '@StarHindis',
      enabled: !!language.facebookUrl,
      Icon: Facebook,
      label: 'Facebook',
    },
    {
      platform: 'Instagram',
      url: language.instagramUrl,
      username: '@StarHindis',
      enabled: !!language.instagramUrl,
      Icon: Instagram,
      label: 'Instagram',
    },
    {
      platform: 'Threads',
      url: language.threadsUrl,
      username: '@StarHindis',
      enabled: !!language.threadsUrl,
      Icon: ExternalLink,
      label: 'Threads',
    },
    {
      platform: 'WhatsApp',
      url: language.whatsappUrl,
      username: 'Star Hindis Channel',
      enabled: !!language.whatsappUrl,
      Icon: MessageCircle,
      label: 'WhatsApp',
    },
  ];

  const activeSocials = socials.filter((s) => s.enabled && s.url);

  if (activeSocials.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-gray-50 border-y border-gray-100">
      <div className="container-section">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 mb-3">
            Connect With Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Follow {language.nativeStarHindisName} across all platforms.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {activeSocials.map((social) => (
            <Link
              key={social.platform}
              href={social.url!}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-6 py-3 rounded-xl border border-gray-200 bg-white hover:border-brand-300/50 hover:shadow-md transition-colors text-brand-700 font-semibold text-sm"
            >
              {social.Icon ? (
                <social.Icon className="w-4 h-4 group-hover:text-brand-600 transition-colors" />
              ) : (
                <span className="w-4 h-4 rounded-full flex items-center justify-center text-lg">🔗</span>
              )}
              <span>{social.label}: {social.username}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
