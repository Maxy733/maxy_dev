import { Home } from '../home';
import { homeMetadata } from '../seo';

export const metadata = homeMetadata.en;

export default function Page() {
  return <Home locale="en" />;
}
