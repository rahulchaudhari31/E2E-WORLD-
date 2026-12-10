import E2eCyberSolutionsHero from './E2eCyberSolutionsHero';
import E2eCyberSolutionsOverview from './E2eCyberSolutionsOverview';
import E2eCyberSolutionsServices from './E2eCyberSolutionsServices';
import E2eCyberSolutionsDetails from './E2eCyberSolutionsDetails';
import E2eCyberSolutionsRegions from './E2eCyberSolutionsRegions';
import E2eCyberSolutionsFaq from './E2eCyberSolutionsFaq';
import OtherVentures from '../../components/ventures/OtherVentures';
import ventures from '../../data/ventures';
import NotFound from '../NotFound';

const E2eCyberSolutions = () => {
  const venture = ventures.find((item) => item.slug === 'e2e-cyber-solutions');

  if (!venture) {
    return <NotFound />;
  }

  return (
    <main>
      <E2eCyberSolutionsHero venture={venture} />
      <E2eCyberSolutionsOverview venture={venture} />
      <E2eCyberSolutionsServices venture={venture} />
      <E2eCyberSolutionsDetails venture={venture} />
      <E2eCyberSolutionsRegions venture={venture} />
      <E2eCyberSolutionsFaq venture={venture} />
      <OtherVentures currentSlug={venture.slug} />
    </main>
  );
};

export default E2eCyberSolutions;
