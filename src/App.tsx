/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HeroSection, AboutSection, ResultsGallerySection, TrustSection, IntermediateCta, HowItWorksSection, BehindScenesSection, FinalCtaSection, MainFooter, FloatingWhatsApp } from './components';

export default function App() {
  return (
    <div className="w-full min-h-screen bg-premium-sand font-sans antialiased text-premium-dark selection:bg-premium-teal/20">
      <HeroSection />
      <AboutSection />
      <ResultsGallerySection />
      <TrustSection />
      <IntermediateCta />
      <HowItWorksSection />
      <BehindScenesSection />
      <FinalCtaSection />
      <MainFooter />
      <FloatingWhatsApp />
    </div>
  );
}
