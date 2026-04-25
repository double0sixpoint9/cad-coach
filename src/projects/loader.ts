import type { Project } from '../types';

const modules = import.meta.glob('./*.json', { eager: true });

export const allProjects: Project[] = Object.values(modules) as Project[];
