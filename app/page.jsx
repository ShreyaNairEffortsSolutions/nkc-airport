import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import Services from '@/components/Services';
import Statement from '@/components/Statement';
import Destinations from '@/components/Destinations';
import Alerts from '@/components/Alerts';
import News from '@/components/News';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Hero />
      <Ticker />
      <Services />
      <Statement />
      <Destinations />
      <Alerts />
      <News />
      <Newsletter />
      <Footer />
    </>
  );
}
