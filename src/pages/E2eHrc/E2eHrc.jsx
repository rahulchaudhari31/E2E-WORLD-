import E2eHrcHero from './E2eHrcHero';
import E2eHrcOverview from './E2eHrcOverview';
import E2eHrcServices from './E2eHrcServices';
import E2eHrcDetails from './E2eHrcDetails';
import E2eHrcRegions from './E2eHrcRegions';
import E2eHrcFaq from './E2eHrcFaq';
import OtherVentures from '../../components/ventures/OtherVentures';
import ventures from '../../data/ventures';
import NotFound from '../NotFound';

const E2eHrc = () => {
  const venture = ventures.find((item) => item.slug === 'e2e-hrc');

  if (!venture) {
    return <NotFound />;
  }

  return (
    <main>
      <E2eHrcHero venture={venture} />
      <E2eHrcOverview venture={venture} />
      <E2eHrcServices venture={venture} />
      <E2eHrcDetails venture={venture} />
      <E2eHrcRegions venture={venture} />
      <E2eHrcFaq venture={venture} />
      <OtherVentures currentSlug={venture.slug} />
    </main>
  );
};

export default E2eHrc;
