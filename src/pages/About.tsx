import React from 'react';
import { useTranslation } from 'react-i18next';
import { getAboutData } from '../data/about';
import { useScrollToTop } from '../hooks/useScrollToTop';
import ScrollToTopButton from '../components/ScrollToTopButton';
import AboutHero from '../components/about/AboutHero';
import ExperienceSection from '../components/about/ExperienceSection';
import SkillsSection from '../components/about/SkillsSection';
import EducationAndCertsSection from '../components/about/EducationAndCertsSection';
import AchievementsSection from '../components/about/AchievementsSection';
import VolunteeringAndLanguagesSection from '../components/about/VolunteeringAndLanguagesSection';

const About: React.FC = () => {
  const { i18n } = useTranslation();
  const { showScrollButton, scrollToTop } = useScrollToTop();
  const data = getAboutData(i18n.language);

  return (
    <section id="about" className="py-16 md:py-24 text-slate-800 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <AboutHero paragraphs={data.professionalSummary} />
        <ExperienceSection experience={data.experience} />
        <SkillsSection
          technicalSkills={data.technicalSkills}
          softSkills={data.softSkills}
        />
        <EducationAndCertsSection
          education={data.education}
          certifications={data.certifications}
        />
        <AchievementsSection achievements={data.achievements} />
        <VolunteeringAndLanguagesSection
          volunteering={data.volunteering}
          languages={data.languages}
        />
      </div>

      <ScrollToTopButton
        visible={showScrollButton}
        onClick={scrollToTop}
        positionClass="right-[100px] sm:right-[110px] z-40"
      />
    </section>
  );
};

export default About;
