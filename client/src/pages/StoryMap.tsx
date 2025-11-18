import { useState } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import StudyIntroduction from '@/components/StudyIntroduction';
import ProblemStatement from '@/components/ProblemStatement';
import GlobalDataCoverage from '@/components/GlobalDataCoverage';
import SMDWCriteria from '@/components/SMDWCriteria';
import RegionalFocus from '@/components/RegionalFocus';
import CountryDiagnostics from '@/components/CountryDiagnostics';
import PolicyImplications from '@/components/PolicyImplications';
import DataToAction from '@/components/DataToAction';
import CallToAction from '@/components/CallToAction';

export default function StoryMap() {
  const [selectedCountry, setSelectedCountry] = useState<string>('drc');

  // todo: remove mock functionality
  const countryData = {
    drc: {
      id: 'drc',
      name: 'Democratic Republic of the Congo',
      smdwCoverage: 14,
      improvedSource: 73,
      reliability: 80,
      onPremises: 50,
      microbialSafety: 30,
      bindingConstraint: 'Water quality and unequal access to household connections',
      policyPriority: 'Nationwide water safety initiative + investments in on-premises access'
    },
    lesotho: {
      id: 'lesotho',
      name: 'Lesotho',
      smdwCoverage: 26,
      improvedSource: 85,
      reliability: 88,
      onPremises: 35,
      microbialSafety: 68,
      bindingConstraint: 'Household connections',
      policyPriority: 'Expand on-premises infrastructure while protecting water quality'
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const top = element.offsetTop - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero">
        <HeroSection onScrollToNext={() => scrollToSection('study-introduction')} />
      </section>

      {/* Study Introduction */}
      <StudyIntroduction />

      {/* Problem Statement */}
      <ProblemStatement />

      {/* Global Data Coverage */}
      <GlobalDataCoverage />

      {/* SMDW Criteria */}
      <SMDWCriteria />

      {/* Regional Focus */}
      <RegionalFocus />

      {/* Country Diagnostics */}
      <CountryDiagnostics />

      {/* Policy Implications */}
      <PolicyImplications />

      {/* Data to Action */}
      <DataToAction />


      {/* Call to Action */}
      <CallToAction />
    </div>
  );
}