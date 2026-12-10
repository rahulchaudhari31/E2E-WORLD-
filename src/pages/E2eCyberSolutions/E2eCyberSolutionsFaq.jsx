import { ExternalLink } from 'lucide-react';
import { Button, Container, Reveal, SectionHeading } from '../../components/common';
import FaqAccordion from '../../components/ventures/FaqAccordion';
import { getVentureFaqs } from '../../utils/ventureFaqs';

const E2eCyberSolutionsFaq = ({ venture }) => {
  const faqs = getVentureFaqs(venture);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="FAQs"
            title="Questions, answered"
            subtitle={`A few common questions about working with ${venture.name}.`}
          />

          <Reveal preset="fadeUp">
            <FaqAccordion items={faqs} color={venture.color} />
          </Reveal>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-100 bg-offwhite p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-heading font-semibold text-navy">
                Ready to speak with {venture.name}?
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Visit the official website or contact the group team.
              </p>
            </div>
            <Button
              href={venture.externalUrl}
              variant="primary"
              iconRight={ExternalLink}
              className="shrink-0"
              aria-label={`Visit ${venture.name} official website (opens in a new tab)`}
            >
              Visit official website
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default E2eCyberSolutionsFaq;
