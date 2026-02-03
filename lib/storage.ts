import { Project, CreateProjectDTO, UpdateProjectDTO } from './types';

const STORAGE_KEY = 'projects';

const isBrowser = typeof window !== 'undefined';

export const storage = {
  getProjects(): Project[] {
    if (!isBrowser) return [];
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  getProjectById(id: string): Project | null {
    const projects = this.getProjects();
    return projects.find(p => p.id === id) || null;
  },

  saveProjects(projects: Project[]): void {
    if (!isBrowser) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  createProject(data: CreateProjectDTO): Project {
    const projects = this.getProjects();
    const now = new Date().toISOString();
    
    const newProject: Project = {
      id: crypto.randomUUID(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };

    projects.push(newProject);
    this.saveProjects(projects);
    return newProject;
  },

  updateProject(id: string, data: UpdateProjectDTO): Project | null {
    const projects = this.getProjects();
    const index = projects.findIndex(p => p.id === id);
    
    if (index === -1) return null;

    const updatedProject = {
      ...projects[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    projects[index] = updatedProject;
    this.saveProjects(projects);
    return updatedProject;
  },

  searchProjects(query: string): Project[] {
    const projects = this.getProjects();
    const lowerQuery = query.toLowerCase();
    
    return projects.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.client.toLowerCase().includes(lowerQuery)
    );
  },
};