// import React from 'react'
// import Navbar from './comps/Navbar'
// import Hero from './comps/Hero'
// import About from './comps/About'
// import ProjectDisplay from './comps/ProjectDisplay'
// import Services from './comps/Services'
// import { Award } from 'lucide-react'
// import Awards from './comps/Awards'
// import Team from './comps/Team'
// import TechTeam from './comps/TechTeam'
// import WhyChooseUs from './comps/WhyChooseUs'
// import ExperiencePortfolio from './comps/ExperiencePortfolio'
// import Fleet from './comps/Fleet'
// import Clients from './comps/Clients'
// import Footer from './comps/Footer'
// const App = () => {
//   return (
//    <>
//    <Navbar/>
//    <Hero/>
//    <About />
//    <ProjectDisplay/>
//    <Awards/>
   
//    <Team/>
//    <TechTeam/>
//    <Services/>
//    <WhyChooseUs/>
//    <ExperiencePortfolio/>
//    <Fleet/>
//    <Clients/>
//    <Footer/>
//    </>
//   )
// }

// export default App
import React from 'react';
import Navbar from './comps/Navbar';
import Hero from './comps/Hero';
import About from './comps/About';
import ProjectDisplay from './comps/ProjectDisplay';
import Awards from './comps/Awards';
import Team from './comps/Team';
import TechTeam from './comps/TechTeam';
import Services from './comps/Services';
import WhyChooseUs from './comps/WhyChooseUs';
import ExperiencePortfolio from './comps/ExperiencePortfolio';
import Fleet from './comps/Fleet';
import Clients from './comps/Clients';
import Footer from './comps/Footer';

const App = () => {
  return (
    <>
      <Navbar />
      
      <div id="home">
        <Hero />
      </div>

      <div id="about" className="scroll-mt-24">
        <About />
        <ProjectDisplay />
        <Awards />
      </div>

      <div id="services" className="scroll-mt-24">
        <Services />
        <WhyChooseUs />
        <ExperiencePortfolio />
      </div>

      <div id="team" className="scroll-mt-24">
        <Team />
        <TechTeam />
      </div>

      <div id="fleet" className="scroll-mt-24">
        <Fleet />
      </div>

      <div id="clients" className="scroll-mt-24">
        <Clients />
      </div>

      <Footer />
    </>
  );
}

export default App;