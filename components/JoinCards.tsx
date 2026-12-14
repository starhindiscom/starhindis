interface JoinCardsProps {
  language: {
    content: {
      join: {
        heading: string;
        subheading: string;
      };
      creator: {
        heading: string;
        cta: string;
      };
      business: {
        heading: string;
        cta: string;
      };
    };
  };
}

type MembershipType = 'creator' | 'business' | 'professional' | 'student' | 'partner';

const MEMBERSHIP_CONFIG: Record<
  MembershipType,
  {
    heading: string;
    description: string;
    cta: string;
    icon: string;
    color: string;
  }
> = {
  creator: {
    heading: 'Join as Creator',
    description: 'Create content in your language and grow across the Star Hindis network.',
    cta: 'Apply as Creator',
    icon: '✍️',
    color: 'brand',
  },
  business: {
    heading: 'Register Business',
    description: 'Connect with sponsors through the Brand Portal and monetize your content.',
    cta: 'Business Registration',
    icon: '🤝',
    color: 'gold',
  },
  professional: {
    heading: 'Join as Professional',
    description: 'Share your professional skills with the Star Hindis community.',
    cta: 'Apply as Professional',
    icon: '💼',
    color: 'brand',
  },
  student: {
    heading: 'Join as Student',
    description: 'Learn digital skills and build your career with Star Hindis Academy.',
    cta: 'Apply as Student',
    icon: '🎓',
    color: 'gold',
  },
  partner: {
    heading: 'Become a Partner',
    description: 'Partner with Star Hindis for sponsorships and collaborations.',
    cta: 'Become a Partner',
    icon: '🤝',
    color: 'brand',
  },
};

interface JoinCardProps {
  type: MembershipType;
  config: {
    heading: string;
    cta: string;
  };
  language: JoinCardsProps['language'];
}

function JoinCard({ type, config, language }: JoinCardProps) {
  const m = MEMBERSHIP_CONFIG[type];
  const colorClass =
    m.color === 'brand' ? 'border-brand-200 bg-brand-50 text-brand-700' : 'border-gold-200 bg-gold-50 text-gold-700';

  return (
    <div className={`rounded-2xl border border-gray-100 bg-white p-8 hover:border-brand-300/50 hover:shadow-xl hover:shadow-brand-100/60 transition-all group`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold shadow-md mb-4 ${colorClass}`}>
        {m.icon}
      </div>
      <h3 className="font-bold text-gray-900 mb-2">{config.heading}</h3>
      <p className="text-sm text-gray-600 mb-6">{m.description}</p>
      <a
        href={`/join/${type}`}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-600 text-white text-sm font-semibold shadow-lg shadow-brand-500/40 transition-all hover:bg-brand-700 hover:-translate-y-0.5"
      >
        {config.cta}
      </a>
    </div>
  );
}

export function JoinCards({ language }: JoinCardsProps) {
  const types: MembershipType[] = ['creator', 'business', 'professional', 'student', 'partner'];

  return (
    <section className="py-20 border-y border-gray-100 bg-white">
      <div className="container-section">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 mb-3">
            {language.content.join.heading}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">{language.content.join.subheading}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {types.map((type) => {
            const config = {
              heading: type === 'creator' ? language.content.creator.heading : MEMBERSHIP_CONFIG[type].heading,
              cta: type === 'creator' ? language.content.creator.cta : MEMBERSHIP_CONFIG[type].cta,
            };
            // Override business heading/cta if language provides them
            const heading =
              type === 'business' ? language.content.business.heading : config.heading;
            const cta =
              type === 'business' ? language.content.business.cta : config.cta;

            return (
              <JoinCard
                key={type}
                type={type}
                config={{ heading, cta }}
                language={language}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
