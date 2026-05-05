import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import StickyNav from '@/components/StickyNav';
import PageTransition from '@/components/PageTransition';
import BackToTop from '@/components/BackToTop';
import ScrollProgress from '@/components/ScrollProgress';
import { I18nProvider } from '@/components/I18n';

export const metadata = {
  title: 'Nouakchott–Oumtounsy International · NKC',
  description:
    'The principal aviation gateway of the Islamic Republic of Mauritania, operated by Terminals Holding Limited.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Inter:wght@300;400;500;600;700&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/logo.png" type="image/png" />
      </head>
      <body>
        <SmoothScroll />
        <I18nProvider>
          <ScrollProgress />
          <StickyNav />
          <PageTransition>{children}</PageTransition>
          <BackToTop />
        </I18nProvider>
      </body>
    </html>
  );
}
