import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getFeaturedProjects, getProjectsData, Project } from '../data/projects';
import { useScrollToTop } from '../hooks/useScrollToTop';
import FeaturedProjectsSection from '../components/projects/FeaturedProjectsSection';
import ProjectCategoryFilter, { DataAiFilter } from '../components/projects/ProjectCategoryFilter';
import ProjectCategorySection from '../components/projects/ProjectCategorySection';
import ProjectDetailModal from '../components/DetailModal';
import CaseStudyModal from '../components/CaseStudyModal';
import ScrollToTopButton from '../components/ScrollToTopButton';

const filterDataAiProjects = (projects: Project[], filter: DataAiFilter): Project[] => {
  if (filter === 'data') return projects.filter((p) => p.category === 'Data Engineer');
  if (filter === 'ai') return projects.filter((p) => p.category === 'AI Developer');
  return projects;
};

const ProjectsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { showScrollButton, scrollToTop } = useScrollToTop();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCaseStudyProject, setSelectedCaseStudyProject] = useState<Project | null>(null);
  const [dataAiFilter, setDataAiFilter] = useState<DataAiFilter>('all');

  const projects = getProjectsData(i18n.language);
  const featuredProjects = getFeaturedProjects(projects);
  const catalogProjects = projects.filter((p) => !p.featured);

  const dataAiProjects = catalogProjects.filter(
    (p) => p.category === 'Data Engineer' || p.category === 'AI Developer'
  );
  const dataCount = dataAiProjects.filter((p) => p.category === 'Data Engineer').length;
  const aiCount = dataAiProjects.filter((p) => p.category === 'AI Developer').length;
  const displayedDataAiProjects = filterDataAiProjects(dataAiProjects, dataAiFilter);

  const backendProjects = catalogProjects.filter((p) => p.category === 'Backend Developer');
  const fullStackProjects = catalogProjects.filter((p) => p.category === 'Full Stack Developer');

  const handleOpenCaseStudy = (project: Project) => {
    setSelectedProject(null);
    setSelectedCaseStudyProject(project);
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <header className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          {t('projects.title')}
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {t('projects.desc')}
        </p>
      </header>

      <main>
        <FeaturedProjectsSection
          projects={featuredProjects}
          onDetailsClick={setSelectedProject}
          onCaseStudyClick={handleOpenCaseStudy}
        />

        <ProjectCategorySection
          highlight={t('projects.categories.aiSoftwareHighlight')}
          title={t('projects.categories.aiSoftwareTitle')}
          projects={displayedDataAiProjects}
          onDetailsClick={setSelectedProject}
          onCaseStudyClick={handleOpenCaseStudy}
          headerRight={
            <ProjectCategoryFilter
              activeFilter={dataAiFilter}
              onChange={setDataAiFilter}
              totalCount={dataAiProjects.length}
              dataCount={dataCount}
              aiCount={aiCount}
            />
          }
        />

        <ProjectCategorySection
          highlight={t('projects.categories.backendHighlight')}
          title={t('projects.categories.backendTitle')}
          projects={backendProjects}
          onDetailsClick={setSelectedProject}
          onCaseStudyClick={handleOpenCaseStudy}
        />

        <ProjectCategorySection
          highlight={t('projects.categories.fullStackHighlight')}
          title={t('projects.categories.fullStackTitle')}
          projects={fullStackProjects}
          onDetailsClick={setSelectedProject}
          onCaseStudyClick={handleOpenCaseStudy}
        />
      </main>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenCaseStudy={handleOpenCaseStudy}
        />
      )}

      {selectedCaseStudyProject && (
        <CaseStudyModal
          project={selectedCaseStudyProject}
          onClose={() => setSelectedCaseStudyProject(null)}
        />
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
