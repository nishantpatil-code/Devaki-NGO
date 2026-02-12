import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Whoweare from './sections/Whoweare';
import About from './sections/About';
import WhyItMatters from './sections/WhyItMatters';
// import SuccessStories from './sections/SuccessStories';
import Gallery from './sections/Gallery';
// import Partners from './sections/Partners';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import WhatWeDo from './sections/WhatWeDo';
import GetInvolved from './sections/GetInvolved';
import Donate from './sections/Donate';
function App() {
  return (
    <div className="relative min-h-screen bg-eggshell overflow-x-hidden">
      <Navbar />
      <main>
        {/* Story Flow:
          1. Hook - The emotional connection (Hero)
          2. Problem - The crisis we face (Stats)
          3. Context - Our story and mission (About)
          4. History - Journey through time (Timeline)
          5. Importance - Why this matters (WhyItMatters)
          6. Solution - What we're doing (Solutions)
          7. Proof - Real impact stories (SuccessStories)
          8. Beauty - Visual moments (Gallery)
          9. Voices - Testimonials (Testimonials)
          10. Community - Partners (Partners) - HIDDEN
          11. Action - Get involved (Contact)
        */}
        <Hero />
        <Whoweare />
        <About />
        <WhatWeDo />
        <WhyItMatters />
        <GetInvolved />
        <Gallery />
        {/* <Partners /> */}
        <Contact />
        <Donate />
      </main>
      <Footer />
    </div>
  );
}

export default App;

