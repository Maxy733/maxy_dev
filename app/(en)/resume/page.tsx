import { ResumeView } from '../../resume/resume-view';
import { ui } from '../../locale';
import { resumePath } from '../../projects';
import { pageMetadata } from '../../seo';

export const metadata = pageMetadata('en', resumePath, ui.en.résumé,
  'Preview or download the résumé of Kyaw Tay Za (Maxy), a junior developer based in Bangkok.');

export default function Page() {
  return <ResumeView locale="en" />;
}
