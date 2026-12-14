import Link from 'next/link';
import { Play, ExternalLink } from 'lucide-react';

interface YouTubeIntroProps {
  videoId: string;
  title: string;
  intro: string;
  ctaText: string;
}

export function YouTubeIntro({ videoId, title, intro, ctaText }: YouTubeIntroProps) {
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="container-section">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 mb-3">
            Introduction
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">{intro}</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-gray-200 bg-gray-900 overflow-hidden shadow-2xl aspect-video relative">
            <iframe
              src={embedUrl}
              title={title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div className="mt-6 flex justify-center">
            <Link
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white text-sm font-semibold shadow-xl shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-0.5"
            >
              <ExternalLink className="w-4 h-4" /> Watch on YouTube
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
