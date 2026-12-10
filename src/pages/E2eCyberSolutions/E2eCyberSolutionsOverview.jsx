import { ExternalLink } from 'lucide-react';
import { Badge, Button, Container, Reveal } from '../../components/common';
import { getVentureIcon } from '../../components/ventures/ventureIcons';

const E2eCyberSolutionsOverview = ({ venture }) => {
  const Icon = getVentureIcon(venture.icon);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-12">
          <Reveal preset="fadeRight">
            <div>
              <span
                className="text-sm font-semibold uppercase tracking-[0.18em]"
                style={{ color: venture.color }}
              >
                Overview
              </span>
              <h2 className="mt-3 text-3xl font-bold font-heading text-navy sm:text-4xl">
                About {venture.name}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                {venture.longDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {venture.services.slice(0, 4).map((service) => (
                  <Badge key={service} color={venture.color}>
                    {service}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal preset="fadeLeft" delay={0.1}>
            <aside className="relative overflow-hidden rounded-3xl border border-slate-100 bg-offwhite p-6 shadow-[var(--shadow-card)] sm:p-7">
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl"
                style={{ backgroundColor: `${venture.color}1f` }}
                aria-hidden="true"
              />
              <div className="relative">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: `${venture.color}15`,
                    color: venture.color,
                  }}
                >
                  <Icon size={28} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold font-heading text-navy">
                  {venture.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {venture.tagline}
                </p>

                <div className="mt-6 rounded-2xl bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Regions covered
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {venture.regions.map((region) => (
                      <Badge key={region} color={venture.color}>
                        {region}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  href={venture.externalUrl}
                  variant="primary"
                  size="md"
                  iconRight={ExternalLink}
                  className="mt-6 w-full"
                  aria-label={`Visit ${venture.name} official website (opens in a new tab)`}
                >
                  Visit official website
                </Button>
              </div>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default E2eCyberSolutionsOverview;
