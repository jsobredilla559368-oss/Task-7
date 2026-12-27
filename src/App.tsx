import { useState } from 'react';
import type { InquiryTopic } from './data/portfolio';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AssuranceStrip } from './components/AssuranceStrip';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { BuildProcessSection } from './components/BuildProcessSection';
import { WorkShowcaseSection } from './components/WorkShowcaseSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ScopeEstimatorSection } from './components/ScopeEstimatorSection';
import { AvailabilityFaqSection } from './components/AvailabilityFaqSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';

export default function App() {
  const [inquiryTopic, setInquiryTopic] = useState<InquiryTopic>('Freelance website build');
  const [prefillNote, setPrefillNote] = useState('');
  const [focusTrigger, setFocusTrigger] = useState(0);

  const scrollToInquiry = (topic?: InquiryTopic, note?: string) => {
    if (topic) setInquiryTopic(topic);
    if (note) setPrefillNote(note);
    setFocusTrigger((prev) => prev + 1);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onStartProject={() => scrollToInquiry()} />

      <main id="main-content" className="flex-1">
        <Hero
          onSelectTriage={(topic) => scrollToInquiry(topic)}
          onStartProject={() => scrollToInquiry()}
        />
        <AssuranceStrip />
        <CapabilitiesSection onSelectTrackCta={(topic) => scrollToInquiry(topic)} />
        <BuildProcessSection onStartProject={() => scrollToInquiry()} />
        <WorkShowcaseSection />
        <CredentialsSection />
        <ScopeEstimatorSection
          onApplyScope={(topic, note) => scrollToInquiry(topic, note)}
        />
        <AvailabilityFaqSection />
        <InquirySection
          selectedTopic={inquiryTopic}
          prefillNote={prefillNote}
          focusTrigger={focusTrigger}
        />
      </main>

      <Footer />
    </div>
  );
}
