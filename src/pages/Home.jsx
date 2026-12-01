import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Industries from '../components/sections/Industries';
import Franchises from '../components/sections/Franchises';
import Stats from '../components/sections/Stats';
import WhyChoose from '../components/sections/WhyChoose';
import ListBrand from '../components/sections/ListBrand';

export default function Home({ query, onQueryChange, results }) {
  return (
    <div id="home">
      <Hero />
      <Services />
      <Industries onSelect={onQueryChange} />
      <Franchises results={results} />
      <Stats />
      <WhyChoose />
      <ListBrand />
    </div>
  );
}
