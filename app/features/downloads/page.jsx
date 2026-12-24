import DownloadsFeature from './DownloadsFeature';
import { getReleaseChannels } from '../../../lib/weekbox-release';

export const metadata = {
  title: 'Downloads | Weekbox',
  description: 'Download the recommended WeekBox V2 stable release or preview V3.',
};

export default async function DownloadsPage() {
  return <DownloadsFeature {...(await getReleaseChannels())} />;
}
