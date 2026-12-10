import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Container, SectionHeading } from '../../components/common';

const E2eCyberSolutionsRegions = ({ venture }) => {
  return (
    <section className="relative overflow-hidden bg-navy py-14 sm:py-16">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(20,184,166,0.14),transparent_60%)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <SectionHeading
          light
          eyebrow="Where We Work"
          title="Regions covered"
          subtitle={`${venture.name} supports clients and talent across the following regions.`}
        />

        <div className="flex flex-wrap justify-center gap-3">
          {venture.regions.map((region, index) => (
            <motion.span
              key={region}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{
                delay: index * 0.08,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white backdrop-blur"
            >
              <MapPin size={15} aria-hidden="true" style={{ color: venture.color }} />
              {region}
            </motion.span>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default E2eCyberSolutionsRegions;
