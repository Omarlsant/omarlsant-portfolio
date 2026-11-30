import { ProjectCategory } from './types';

/** Orden de visualización: Datos y Cloud > IA aplicada > Backend > Full Stack. */
export const STACK_CATEGORY_ORDER: ProjectCategory[] = ['data', 'ai', 'backend', 'fullstack'];

/** Claves i18n por categoría (literales para mantener el tipado estricto de i18next). */
export const STACK_CATEGORY_KEYS = {
  data: {
    label: 'projects.stack.data.label',
    highlight: 'projects.stack.data.highlight',
    rest: 'projects.stack.data.rest',
    desc: 'projects.stack.data.desc',
  },
  ai: {
    label: 'projects.stack.ai.label',
    highlight: 'projects.stack.ai.highlight',
    rest: 'projects.stack.ai.rest',
    desc: 'projects.stack.ai.desc',
  },
  backend: {
    label: 'projects.stack.backend.label',
    highlight: 'projects.stack.backend.highlight',
    rest: 'projects.stack.backend.rest',
    desc: 'projects.stack.backend.desc',
  },
  fullstack: {
    label: 'projects.stack.fullstack.label',
    highlight: 'projects.stack.fullstack.highlight',
    rest: 'projects.stack.fullstack.rest',
    desc: 'projects.stack.fullstack.desc',
  },
} as const;
