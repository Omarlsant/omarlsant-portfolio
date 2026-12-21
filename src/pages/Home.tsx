import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import FeaturedProjectsCarousel, { CarouselProjectItem } from '../components/FeatureCarrousel';
import AchievementsSection from '../components/home/AchievementsSection';
import ValuePillarsSection from '../components/home/ValuePillarsSection';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { getAboutData } from '../data/about';
import { getProjectsData, Project } from '../data/projects';
import { useScrollToTop } from '../hooks/useScrollToTop';
import webScraper from '../assets/images/projects/webScraper.webp';

interface CarouselEntry {
  projectId: string;
  fallbackImage?: string;
  imageFit?: 'cover' | 'contain';
}

const carouselEntries: CarouselEntry[] = [
  { projectId: 'de-1' },
  { projectId: 'de-2' },
  { projectId: 'de-3' },
  { projectId: 'ai-1' },
  { projectId: 'be-1' },
  { projectId: 'ai-7', fallbackImage: webScraper },
];

const buildCarouselItems = (projects: Project[]): CarouselProjectItem[] =>
  carouselEntries.flatMap(({ projectId, fallbackImage, imageFit }) => {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return [];
    const cover = project.screenshots?.[0];
    return [{
      id: project.id,
      title: project.title,
      description: project.description,
      imageUrl: cover?.src ?? fallbackImage,
      imageAlt: cover?.alt ?? project.title,
      imageFit,
      link: project.repoUrl,
      project,
    }];
  });

const Home: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { showScrollButton, scrollToTop } = useScrollToTop();
  const carouselProjects = useMemo(
    () => buildCarouselItems(getProjectsData(i18n.language)),
    [i18n.language]
  );
  const { valuePillars, achievements } = useMemo(
    () => getAboutData(i18n.language),
    [i18n.language]
  );

  return (
    <div className="flex flex-col items-center justify-center p-4 py-16 md:py-24 min-h-screen">
      <div className="flex flex-col items-center gap-10 w-full max-w-5xl">
        <header className="flex flex-col items-center text-center max-w-3xl w-full mt-4">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-sky-100 text-sky-800 text-sm font-semibold tracking-wide">
            {t('home.available')}
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-4">
            Omar Lengua
          </h1>
          <p className="text-lg sm:text-2xl text-sky-600 font-semibold">
            {t('home.title')}
          </p>
        </header>

        <ValuePillarsSection pillars={valuePillars} />

        <AchievementsSection achievements={achievements} />

        {carouselProjects.length > 0 && (
          <FeaturedProjectsCarousel projects={carouselProjects} />
        )}
      </div>

      <ScrollToTopButton visible={showScrollButton} onClick={scrollToTop} positionClass="right-5 z-50" />
    </div>
  );
};

export default Home;
