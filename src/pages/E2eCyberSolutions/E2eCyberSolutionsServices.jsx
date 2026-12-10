import { Container, Reveal, SectionHeading } from '../../components/common';
import { getServiceIcon } from '../../components/ventures/serviceIcons';

const E2eCyberSolutionsServices = ({ venture }) => {
  return (
    <section className="bg-offwhite py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="What We Offer"
          title="Services built around your needs"
          subtitle={`Specialist support from the ${venture.name} team, tailored to your organisation.`}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {venture.services.map((service, index) => {
            const ServiceIcon = getServiceIcon(service);

            return (
              <Reveal
                key={service}
                preset="fadeUp"
                delay={index * 0.05}
                className="h-full"
              >
                <article className="group h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${venture.color}15`,
                      color: venture.color,
                    }}
                  >
                    <ServiceIcon size={23} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold font-heading text-navy">
                    {service}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    Talk to our team about how this service can support your
                    business goals.
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default E2eCyberSolutionsServices;
