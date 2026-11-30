import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaProjectDiagram, FaUserAlt, FaPaperPlane, FaServer, FaBrain, FaDatabase } from 'react-icons/fa';
import FeaturedProjectsCarousel, { CarouselProjectItem } from '../components/FeatureCarrousel';
import AchievementsSection from '../components/home/AchievementsSection';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { getAchievementsData } from '../data/about';
import { getProjectsData, Project } from '../data/projects';
import { useScrollToTop } from '../hooks/useScrollToTop';

import portfolioImage from '../assets/images/f.png';
import keepInShape from '../assets/images/keepInShape.png';
import flightFeelAnalizer from '../assets/images/flightFeelAnalizer.webp';
import californiaDreaming from '../assets/images/californiaDreaming.png';
import webScraper from '../assets/images/webScraper.webp';

interface CarouselEntry {
  projectId: string;
  image: string;
  imageFit?: 'cover' | 'contain';
}

const carouselEntries: CarouselEntry[] = [
  { projectId: 'fs-1', image: portfolioImage, imageFit: 'contain' },
  { projectId: 'ai-2', image: keepInShape },
  { projectId: 'ai-3', image: flightFeelAnalizer },
  { projectId: 'ai-4', image: californiaDreaming },
  { projectId: 'ai-7', image: webScraper },
];

const buildCarouselItems = (projects: Project[]): CarouselProjectItem[] =>
  carouselEntries.flatMap(({ projectId, image, imageFit }) => {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return [];
    return [{ id: project.id, title: project.title, description: project.description, imageUrl: image, imageFit, link: project.repoUrl, project }];
  });

const Home: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { showScrollButton, scrollToTop } = useScrollToTop();
  const carouselProjects = buildCarouselItems(getProjectsData(i18n.language));
  const achievements = getAchievementsData(i18n.language);

  const actionCards = [
    { to: '/projects', icon: FaProjectDiagram, title: t('home.cards.projects.title'), desc: t('home.cards.projects.desc') },
    { to: '/about', icon: FaUserAlt, title: t('home.cards.about.title'), desc: t('home.cards.about.desc') },
    { to: '/contact', icon: FaPaperPlane, title: t('home.cards.contact.title'), desc: t('home.cards.contact.desc') },
  ];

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
          <p className="text-lg sm:text-2xl text-sky-600 font-semibold mb-6">
            {t('home.title')}
          </p>
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm px-6 py-5 sm:px-8 w-full max-w-2xl">
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t('home.heroDesc')}
            </p>
          </div>
        </header>

        <section className="w-full max-w-5xl mt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {actionCards.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col items-center text-center p-8 bg-white border border-slate-100 hover:border-sky-200 rounded-2xl shadow-lg shadow-slate-200/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-sky-100/50"
              >
                <div className="p-4 bg-sky-50 rounded-full mb-6 group-hover:bg-sky-100 transition-colors">
                  <item.icon size={32} className="text-sky-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">{item.desc}</p>
                <span className="mt-auto font-bold text-sky-600 group-hover:underline text-sm flex items-center gap-1">
                  {t('home.cards.explore')} <span className="text-lg leading-none">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 w-full max-w-3xl text-center bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-50/50 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-2xl font-extrabold text-slate-900 mb-6">{t('home.strategy.title')}</h3>
            <div className="flex justify-center items-center gap-8 mb-8">
              <FaDatabase size={32} className="text-sky-500" title="Data Engineering" />
              <FaBrain size={36} className="text-slate-800" title="Applied AI & GenAI" />
              <FaServer size={30} className="text-slate-400" title="Backend & Cloud" />
            </div>
            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              {t('home.strategy.descPart1')}{' '}
              <strong className="text-slate-800">{t('home.strategy.backend')}</strong>{' '}
              {t('home.strategy.descPart2')}{' '}
              <strong className="text-slate-800">{t('home.strategy.dataAi')}</strong>{' '}
              {t('home.strategy.descPart3')}
            </p>
          </div>
        </section>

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
