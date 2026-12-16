import { View } from 'react-native';
import { AnchorSection, ScrollProvider } from '../src/ScrollContext';
import { colors } from '../src/theme';
import Navbar from '../src/components/Navbar';
import Hero from '../src/components/Hero';
import Stats from '../src/components/Stats';
import Services from '../src/components/Services';
import Projects from '../src/components/Projects';
import About from '../src/components/About';
import Testimonials from '../src/components/Testimonials';
import Process from '../src/components/Process';
import StackSection from '../src/components/Stack';
import Contact from '../src/components/Contact';
import Footer from '../src/components/Footer';

export default function Home() {
  return (
    <ScrollProvider>
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Navbar />
        <AnchorSection id="top">
          <Hero />
        </AnchorSection>
        <Stats />
        <AnchorSection id="services">
          <Services />
        </AnchorSection>
        <AnchorSection id="projets">
          <Projects />
        </AnchorSection>
        <AnchorSection id="apropos">
          <About />
        </AnchorSection>
        <AnchorSection id="temoignages">
          <Testimonials />
        </AnchorSection>
        <AnchorSection id="processus">
          <Process />
        </AnchorSection>
        <AnchorSection id="stack">
          <StackSection />
        </AnchorSection>
        <AnchorSection id="contact">
          <Contact />
        </AnchorSection>
        <Footer />
      </View>
    </ScrollProvider>
  );
}
