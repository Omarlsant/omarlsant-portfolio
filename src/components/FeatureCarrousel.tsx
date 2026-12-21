import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import 'swiper/css/autoplay';
import { FaExternalLinkAlt, FaChevronLeft, FaChevronRight, FaBookOpen, FaLock } from 'react-icons/fa';
import { Project } from '../data/projects';
import CaseStudyModal from './CaseStudyModal';
import CarouselSlideHeader from './home/CarouselSlideHeader';

export interface CarouselProjectItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  link?: string;
  project: Project;
}

const syncInitialLoop = (swiper: SwiperType) => {
  requestAnimationFrame(() => {
    if (swiper.destroyed || !swiper.params.loop) return;
    swiper.update();
    if (swiper.activeIndex === 0) {
      swiper.slidePrev(0, false);
      swiper.slideNext(0, false);
    }
  });
};

const FeaturedProjectsCarousel: React.FC<{ projects: CarouselProjectItem[] }> = ({ projects }) => {
  const { t } = useTranslation();
  const swiperRef = useRef<SwiperType | null>(null);
  const [selectedCaseStudyProject, setSelectedCaseStudyProject] = useState<Project | null>(null);

  if (!projects || projects.length === 0) {
    return <p className="text-center text-slate-500">{t('home.featured.empty')}</p>;
  }

  const openCaseStudy = (project: Project) => {
    if (project.caseStudy) setSelectedCaseStudyProject(project);
  };

  return (
    <section className="w-full max-w-6xl mt-12 px-4 sm:px-8 lg:px-10 py-10 bg-slate-100/80 border border-slate-200 rounded-3xl">
      <h2 className="text-3xl font-extrabold text-center mb-6 text-slate-900">
        {t('home.featured.title')}
      </h2>

      <div
        className="relative w-full"
        style={{ '--swiper-pagination-bottom': '0px', '--swiper-theme-color': '#0284c7' } as React.CSSProperties}
      >
        <Swiper
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            syncInitialLoop(swiper);
          }}
          modules={[Pagination, Autoplay, EffectCoverflow]}
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          spaceBetween={20}
          watchSlidesProgress={true}
          loop={projects.length >= 4}
          coverflowEffect={{ rotate: 30, stretch: 0, depth: 100, modifier: 1, slideShadows: false }}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="mySwiper w-full pb-14 pt-6"
          breakpoints={{
            640: { slidesPerView: 'auto', spaceBetween: 24 },
            768: { slidesPerView: 'auto', spaceBetween: 32 },
            1024: { slidesPerView: 'auto', spaceBetween: 40 },
          }}
        >
          {projects.map((item) => {
            const imgClass =
              item.imageFit === 'contain'
                ? 'w-full h-48 sm:h-56 object-contain bg-slate-50 p-6 border-b border-slate-200 transition-transform duration-500 group-hover:scale-105'
                : 'w-full h-48 sm:h-56 object-cover object-top border-b border-slate-200 transition-transform duration-500 group-hover:scale-105';

            return (
              <SwiperSlide
                key={item.id}
                onClick={() => openCaseStudy(item.project)}
                className="bg-white border border-slate-300/90 hover:border-sky-400 rounded-2xl shadow-lg shadow-slate-300/60 hover:shadow-xl hover:shadow-sky-100/70 overflow-hidden group transition-all duration-300 !w-[300px] sm:!w-[350px] md:!w-[380px] cursor-pointer"
              >
                <div className="overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt ?? item.title}
                      loading="lazy"
                      className={imgClass}
                    />
                  ) : (
                    <CarouselSlideHeader project={item.project} />
                  )}
                </div>
                <div className="p-6 bg-white relative z-10 flex flex-col">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors mb-2 truncate">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-5 line-clamp-3 min-h-[60px] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="space-y-3 pt-3 border-t border-slate-200/80 mt-auto">
                    {item.project.caseStudy && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openCaseStudy(item.project);
                        }}
                        className="w-full py-2 px-3 text-xs font-bold rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 hover:text-sky-800 border border-sky-200/80 transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-98"
                      >
                        <FaBookOpen className="w-3.5 h-3.5 text-sky-600" />
                        {t('home.featured.viewCaseStudy')}
                      </button>
                    )}

                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center w-full text-xs font-bold text-slate-700 hover:text-sky-600 py-1.5 transition-colors hover:underline gap-1.5"
                      >
                        {t('home.featured.exploreRepo')} <FaExternalLinkAlt className="w-3 h-3" />
                      </a>
                    ) : item.project.isPrivateRepo ? (
                      <span
                        title={t('projects.card.privateRepoNote')}
                        className="inline-flex items-center justify-center w-full text-xs font-semibold text-slate-400 py-1.5 gap-1.5 select-none"
                      >
                        <FaLock className="w-3 h-3" />
                        {t('projects.card.privateRepo')}
                      </span>
                    ) : null}
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label={t('home.featured.prevProject')}
          className="absolute left-1 sm:left-2 lg:-left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white border border-slate-300 text-slate-700 shadow-md hover:border-sky-400 hover:text-sky-600 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
        >
          <FaChevronLeft className="w-4 h-4 -ml-0.5" />
        </button>

        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label={t('home.featured.nextProject')}
          className="absolute right-1 sm:right-2 lg:-right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white border border-slate-300 text-slate-700 shadow-md hover:border-sky-400 hover:text-sky-600 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
        >
          <FaChevronRight className="w-4 h-4 -ml-0.5" />
        </button>
      </div>

      {selectedCaseStudyProject && (
        <CaseStudyModal
          project={selectedCaseStudyProject}
          onClose={() => setSelectedCaseStudyProject(null)}
        />
      )}
    </section>
  );
};

export default FeaturedProjectsCarousel;
