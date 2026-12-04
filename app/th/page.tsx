import { Home } from '../home';
import { homeMetadata } from '../seo';

export const metadata = homeMetadata.th;

export default function Page() {
  return <Home locale="th" />;
}
