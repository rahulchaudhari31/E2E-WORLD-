import ElitePicHero from './ElitePicHero';
import ElitePicOverview from './ElitePicOverview';
import ElitePicServices from './ElitePicServices';
import ElitePicDetails from './ElitePicDetails';
import ElitePicRegions from './ElitePicRegions';
import ElitePicFaq from './ElitePicFaq';
import OtherVentures from '../../components/ventures/OtherVentures';
import ventures from '../../data/ventures';
import NotFound from '../NotFound';

const ElitePic = () => {
  const venture = ventures.find((item) => item.slug === 'elite-pic');

  if (!venture) {
    return <NotFound />;
  }

  return (
    <main>
      <ElitePicHero venture={venture} />
      <ElitePicOverview venture={venture} />
      <ElitePicServices venture={venture} />
      <ElitePicDetails venture={venture} />
      <ElitePicRegions venture={venture} />
      <ElitePicFaq venture={venture} />
      <OtherVentures currentSlug={venture.slug} />
    </main>
  );
};

export default ElitePic;
