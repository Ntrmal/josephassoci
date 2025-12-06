import Hero from './Hero';
import Services from './Services';
import About from './About';
import '../styles/home.css';


function Home() {
  return (
    <>
      <Hero />
      {/* You can show a summary of services/about on home */}
      <Services />
      <About />
    </>
  );
}

export default Home;
