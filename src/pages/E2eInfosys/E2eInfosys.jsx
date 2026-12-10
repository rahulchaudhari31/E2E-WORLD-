import E2eInfosysHero from './E2eInfosysHero';
import E2eInfosysOverview from './E2eInfosysOverview';
import E2eInfosysServices from './E2eInfosysServices';
import E2eInfosysDetails from './E2eInfosysDetails';
import E2eInfosysRegions from './E2eInfosysRegions';
import E2eInfosysFaq from './E2eInfosysFaq';
import OtherVentures from '../../components/ventures/OtherVentures';
import ventures from '../../data/ventures';
import NotFound from '../NotFound';

const E2eInfosys = () => {
  const venture = ventures.find((item) => item.slug === 'e2e-infosys');

  if (!venture) {
    return <NotFound />;
  }

  return (
    <main>
      <E2eInfosysHero venture={venture} />
      <E2eInfosysOverview venture={venture} />
      <E2eInfosysServices venture={venture} />
      <E2eInfosysDetails venture={venture} />
      <E2eInfosysRegions venture={venture} />
      <E2eInfosysFaq venture={venture} />
      <OtherVentures currentSlug={venture.slug} />
    </main>
  );
};

export default E2eInfosys;
