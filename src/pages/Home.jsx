import Hero from "../components/sections/Hero";
import Franchises from "../components/sections/Franchises";
import Stats from "../components/sections/Stats";
import WhyChoose from "../components/sections/WhyChoose";
import ListBrand from "../components/sections/ListBrand";

export default function Home({ query, onQueryChange, results }) {
  return (
    <div id="home">
      <Hero />
      <Franchises results={results} />
      <Stats />
      <WhyChoose />
      <ListBrand />
    </div>
  );
}
