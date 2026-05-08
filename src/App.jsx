
// import React from 'react';
// import Navbar from './comps/Navbar';
// import Hero from './comps/Hero';
// import About from './comps/About';
// import ProjectDisplay from './comps/ProjectDisplay';
// import Awards from './comps/Awards';
// import Team from './comps/Team';
// import TechTeam from './comps/TechTeam';
// import Services from './comps/Services';
// import WhyChooseUs from './comps/WhyChooseUs';
// import ExperiencePortfolio from './comps/ExperiencePortfolio';
// import Fleet from './comps/Fleet';
// import Clients from './comps/Clients';
// import Footer from './comps/Footer';
// import QuoteSection from './comps/QuoteSection';

// const App = () => {
//   return (
//     <>
//       <Navbar />
      
//       <div id="home">
//         <Hero />
//       </div>

//       <div id="about" className="scroll-mt-24">
//         <About />
//       </div>

//       <div id="services" className="scroll-mt-24">
//         <Services />
//         <WhyChooseUs />
//         <ExperiencePortfolio />
//       </div>

//       <div id="team" className="scroll-mt-24">
//         <Team />
//         <TechTeam />
//       </div>

//       <div id="fleet" className="scroll-mt-24">
//         {/* <Fleet /> */}
//       </div>

//       <div id="clients" className="scroll-mt-24">
//         <Clients />
//         <div id="quote" className="scroll-mt-24">
//         <QuoteSection/>
//       </div>
//       </div>

//       <Footer />
//     </>
//   );
// }

// export default App;

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import all your components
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
import QuoteSection from './comps/QuoteSection';

// Import your new Login page
import Login from './comps/Login'; 

// 1. Group your entire landing page into a single sub-component
const MainLandingPage = () => {
  return (
    <>
      <Navbar />
      
      <div id="home">
        <Hero />
      </div>

      <div id="about" className="scroll-mt-24">
        <About />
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
        {/* <Fleet /> */}
      </div>

      <div id="clients" className="scroll-mt-24">
        <Clients />
        <div id="quote" className="scroll-mt-24">
          <QuoteSection />
        </div>
      </div>

      <Footer />
    </>
  );
};

// 2. Use Routes to switch between the Landing Page and Login
const App = () => {
  return (
    <Routes>
      {/* The main URL "/" shows your beautiful scrolling website */}
      <Route path="/" element={<MainLandingPage />} />
      
      {/* The "/login" URL hides the website and shows ONLY the login card */}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;