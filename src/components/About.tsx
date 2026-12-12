import { siteConfig } from '../data/portfolio';

const profileFacts = [
  { label: 'Full Name', value: siteConfig.name },
  { label: 'Academic Institution', value: siteConfig.university },
  { label: 'Field of Study', value: siteConfig.program },
  { label: 'Primary Research & Technical Focus', value: siteConfig.primaryInterest },
  { label: 'Email Address', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  {
    label: 'Direct Telephone',
    value: siteConfig.phones.map((p) => p.display).join(' / '),
    href: siteConfig.phones[0].href,
  },
  { label: 'Location', value: siteConfig.address, fullWidth: true },
];

export function About() {
  return (
    <section id="about" className="border-b border-line py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold tracking-wide text-accent">About Me</p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
              Curious About Technology. Focused on Practical Systems.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="max-w-2xl space-y-5 text-base leading-relaxed text-muted">
              <p>
                I am pursuing Computer Science and Technology at Metropolitan
                University in Sylhet, Bangladesh, with a dedicated focus on
                Artificial Intelligence, Machine Learning, data-driven analysis,
                and intelligent business systems.
              </p>
              <p>
                My work centers on translating analytical models and structured
                software engineering into clear, dependable applications that
                address operational challenges. Through ongoing academic projects
                and disciplined independent study, I aim to bridge technical
                execution with sound business decision-making.
              </p>
            </div>

            <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-line pt-8 sm:grid-cols-2">
              {profileFacts.map((fact) => (
                <div
                  key={fact.label}
                  className={`border-b border-line/70 pb-4 ${
                    fact.fullWidth ? 'sm:col-span-2' : ''
                  }`}
                >
                  <dt className="text-xs font-medium text-muted">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-ink">
                    {fact.href ? (
                      <a
                        href={fact.href}
                        className="underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
