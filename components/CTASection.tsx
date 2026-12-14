interface CTASectionProps {
  language: {
    content: {
      hero: {
        ctaJoin: string;
      };
    };
  };
}

export function CTASection({ language }: CTASectionProps) {
  return (
    <section className="py-24 bg-gradient-to-br from-brand-600 via-brand-700 to-purple-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />
      <div className="container-section relative">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            Don’t Just Support the Idea. Help Build It.
          </h2>
          <p className="text-brand-100 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
            Become one of the people who helped lay the first foundation of Star Hindis Foundation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/join"
              className="px-10 py-4 rounded-xl bg-white text-brand-700 font-bold shadow-2xl shadow-black/30 transition-all hover:bg-brand-50 hover:-translate-y-0.5"
            >
              {language.content.hero.ctaJoin}
            </a>
            <a
              href="/channels"
              className="px-10 py-4 rounded-xl border border-white/30 bg-white/10 text-white font-bold transition-all hover:bg-white/20"
            >
              Explore Channels
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
