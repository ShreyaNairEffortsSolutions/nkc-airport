import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import Services from '@/components/Services';
import Statement from '@/components/Statement';
import Destinations from '@/components/Destinations';
import Partners from '@/components/Partners';
import Alerts from '@/components/Alerts';
import News from '@/components/News';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import ScrollScene from '@/components/ScrollScene';

export default function Page() {
  return (
    <>
      <Hero />
      <Ticker />
      <ScrollScene mode="zoom" amount={0.4}><Services /></ScrollScene>
      <ScrollScene mode="reveal" amount={0.5}><Statement /></ScrollScene>
      <ScrollScene mode="zoom" amount={0.4}><Destinations /></ScrollScene>
      <ScrollScene mode="pan" amount={0.3}><Partners /></ScrollScene>
      <ScrollScene mode="reveal" amount={0.4}><Alerts /></ScrollScene>
      <ScrollScene mode="zoom" amount={0.4}><News /></ScrollScene>
      <ScrollScene mode="pinch" amount={0.3}><Newsletter /></ScrollScene>
      <Footer />
    </>
  );
}
