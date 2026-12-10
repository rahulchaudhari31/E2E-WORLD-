import { PageHero, Seo } from '../../components/common';
import { getVentureFaqs } from '../../utils/ventureFaqs';

const E2eCyberSolutionsHero = ({ venture }) => {
  const faqs = getVentureFaqs(venture);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <Seo
        title={`${venture.name} - ${venture.tagline}`}
        description={venture.shortDescription}
        path={`/ventures/${venture.slug}`}
        image={venture.image}
        jsonLd={faqSchema}
      />
      <PageHero
        eyebrow={venture.tagline}
        title={venture.name}
        subtitle={venture.shortDescription}
        image={venture.image}
        themeColor={venture.color}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Our Companies', to: '/ventures' },
          { label: venture.name },
        ]}
      />
    </>
  );
};

export default E2eCyberSolutionsHero;
