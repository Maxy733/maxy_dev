import type { Metadata } from 'next';
import { localizedPath, type Locale } from './locale';

const siteName = "Max's Abode";
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const siteOrigin = configuredUrl ? new URL(configuredUrl).origin : undefined;

export function pageUrls(path: string) {
  if (!siteOrigin) return undefined;
  const en = new URL(localizedPath(path, 'en'), siteOrigin).href;
  const th = new URL(localizedPath(path, 'th'), siteOrigin).href;
  return { en, th, 'x-default': en };
}

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  const urls = pageUrls(path);
  const image = path === '/' && siteOrigin
    ? new URL('/dreamup_creation_by_kaffeineofficial_dgo5ic7.jpg', siteOrigin).href : undefined;

  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: urls && { canonical: urls[locale], languages: urls },
    openGraph: {
      type, title, description, siteName,
      url: urls?.[locale],
      locale: locale === 'th' ? 'th_TH' : 'en_US',
      alternateLocale: locale === 'th' ? 'en_US' : 'th_TH',
      images: image && [{
        url: image, width: 1280, height: 768,
        alt: locale === 'th' ? 'ห้องเกมอาร์เคดภาพพิกเซลอาร์ต' : 'A pink and cyan pixel-art arcade room',
      }],
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image },
  };
}

export const homeMetadata = {
  en: pageMetadata('en', '/', "Max's Abode | Kyaw Tay Za, Junior Developer",
    'Explore the arcade-themed portfolio of Kyaw Tay Za (Maxy), a junior developer in Bangkok working on software, data science, and applied AI projects.'),
  th: pageMetadata('th', '/', "Max's Abode | Kyaw Tay Za นักพัฒนาระดับจูเนียร์",
    'สำรวจพอร์ตโฟลิโอสไตล์อาร์เคดของ Kyaw Tay Za (Maxy) นักพัฒนาระดับจูเนียร์ในกรุงเทพฯ พร้อมผลงานด้านซอฟต์แวร์ วิทยาการข้อมูล และ AI ประยุกต์'),
};
