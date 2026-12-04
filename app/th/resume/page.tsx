import { ResumeView } from '../../resume/resume-view';
import { ui } from '../../locale';
import { resumePath } from '../../projects';
import { pageMetadata } from '../../seo';

export const metadata = pageMetadata('th', resumePath, ui.th.résumé,
  'ดูตัวอย่างหรือดาวน์โหลดเรซูเม่ของ Kyaw Tay Za (Maxy) นักพัฒนาระดับจูเนียร์ในกรุงเทพฯ');

export default function Page() {
  return <ResumeView locale="th" />;
}
