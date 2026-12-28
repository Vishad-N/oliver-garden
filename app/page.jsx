import Skip from '../components/Skip';
import Sprite from '../components/Sprite';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Ribbon from '../components/Ribbon';
import About from '../components/About';
import Arrival from '../components/Arrival';
import Villas from '../components/Villas';
import Grounds from '../components/Grounds';
import Day from '../components/Day';
import Celebrations from '../components/Celebrations';
import Occasions from '../components/Occasions';
import NewYear from '../components/NewYear';
import Location from '../components/Location';
import Moments from '../components/Moments';
import Faq from '../components/Faq';
import Book from '../components/Book';
import Footer from '../components/Footer';
import Sheet from '../components/Sheet';
import SiteScripts from '../components/SiteScripts';

export default function Page() {
  return (
    <>
      <Skip />
      <Sprite />
      <Nav />
      <main id="main">
        <Hero />
        <Ribbon />
        <About />
        <Arrival />
        <Villas />
        <Grounds />
        <Day />
        <Celebrations />
        <Occasions />
        <NewYear />
        <Location />
        <Moments />
        <Faq />
        <Book />
      </main>
      <Footer />
      <Sheet />
      <SiteScripts />
    </>
  );
}
