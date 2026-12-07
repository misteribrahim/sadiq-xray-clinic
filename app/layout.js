import { Sora } from 'next/font/google';
import './globals.css';
import { clinic } from '../lib/data';

const sora = Sora({ subsets: ['latin'], weight: ['400', '600', '800'], display: 'swap' });

export const metadata = {
  metadataBase: new URL(clinic.site),
  title: { default: 'X-Ray Clinic in Takht Bhai | Sadiq Digital X-Ray Clinic', template: `%s | ${clinic.name}` },
  description: `Digital X-ray in Takht Bhai, Mardan: chest, skull, bone, backbone and joint X-ray by ${clinic.doctor} with ${clinic.years} years of experience. Ashfaq Plaza, Main Malakand Road.`,
  keywords: ['X-ray Takht Bhai', 'digital X-ray Takht Bhai', 'X-ray clinic Mardan', 'chest X-ray Takht Bhai', 'bone X-ray near me', 'spine X-ray Mardan', 'Sadiq X-ray clinic', 'Sadiq Digital X-Ray Clinic', 'X-ray centre Malakand Road'],
  alternates: { canonical: '/' },
  openGraph: {
    title: `${clinic.name} | Takht Bhai`,
    description: 'Digital X-ray clinic in Takht Bhai with 20+ years of experience. Chest, skull, bone, spine and joint X-ray.',
    url: clinic.site, siteName: clinic.name, type: 'website', locale: 'en_PK',
    images: [{ url: '/images/chest-xray.jpg', width: 900, height: 900, alt: 'Digital X-ray at Sadiq Digital X-Ray Clinic' }],
  },
  twitter: { card: 'summary_large_image', title: clinic.name, images: ['/images/chest-xray.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  verification: { google: 'wSuDusS52abysIlxigb1UhHafFawouRWPCnk1lmfHnA' },
};

export const viewport = { themeColor: '#050b14', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={sora.className}>{children}</body>
    </html>
  );
}
