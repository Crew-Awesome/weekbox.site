import HomeFeature from './features/home/HomeFeature';
import { getReleaseChannels } from '../lib/weekbox-release';

export default async function Home() {
  const releases = await getReleaseChannels();
  return <HomeFeature {...releases} />;
}
