import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  getCatalogByCategory,
  getFeaturedProjects,
  getProjectsData,
  Project,
  STACK_CATEGORY_ORDER,
} from '../data/projects';
import { useScrollToTop } from '../hooks/useScrollToTop';
import FeaturedProjectsSection from '../components/projects/FeaturedProjectsSection';
import ProjectCategorySection from '../components/projects/ProjectCategorySection';
import ProjectDetailModal from '../components/DetailModal';
import CaseStudyModal from '../components/CaseStudyModal';
import ScrollToTopButton from '../components/ScrollToTopButton';

const ProjectsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { showScrollButton, scrollToTop } = useScrollToTop();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [caseStudyProject, setCaseStudyProject] = useState<Project | null>(null);

  const projects = getProjectsData(i18n.language);

  const openCaseStudy = (project: Project) => {
    setSelectedProject(null);
    setCaseStudyProject(project);
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <header className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          {t('projects.title')}
        </h1>
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm px-6 py-4 sm:px-8 sm:py-5 max-w-3xl mx-auto">
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{t('projects.desc')}</p>
        </div>
      </header>

      <main>
        <FeaturedProjectsSection
          projects={getFeaturedProjects(projects)}
          onDetailsClick={setSelectedProject}
          onCaseStudyClick={openCaseStudy}
        />

        {STACK_CATEGORY_ORDER.map((category) => (
          <ProjectCategorySection
            key={category}
            category={category}
            projects={getCatalogByCategory(projects, category)}
            onDetailsClick={setSelectedProject}
            onCaseStudyClick={openCaseStudy}
          />
        ))}
      </main>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenCaseStudy={openCaseStudy}
        />
      )}

      {caseStudyProject && (
        <CaseStudyModal project={caseStudyProject} onClose={() => setCaseStudyProject(null)} />
      )}

      <ScrollToTopButton
        visible={showScrollButton}
        onClick={scrollToTop}
        positionClass="right-[100px] sm:right-[110px] z-40"
      />
    </div>
  );
};

export default ProjectsPage;
