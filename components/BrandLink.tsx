import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

interface BrandLinkProps {
  mainDomain: string;
  language: {
    nativeStarHindisName: string;
    content: {
      footer: {
        networkLabel: string;
      };
    };
  };
}

export function BrandLink({ mainDomain, language }: BrandLinkProps) {
  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="container-section">
        <div className="text-center mb-8">
          <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 mb-3">
            {language.content.footer.networkLabel}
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
            <ExternalLink className="w-4 h-4" /> Visit starhindis.com
          </Link>
        </div>
      </div>
    </section>
  );
}
