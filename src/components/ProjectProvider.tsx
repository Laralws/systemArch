import React, { createContext, useContext, useState, useEffect } from 'react';
import { Project, ProjectPhase } from '../types';
import { INITIAL_PROJECTS } from '../data';

interface ProjectContextType {
  projects: Project[];
  loading: boolean;
  getProject: (id: string) => Project | undefined;
  updateProjectPhases: (projectId: string, phases: ProjectPhase[]) => void;
  updateProject: (project: Project) => void;
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('archiview_projects');
    if (saved) {
      setProjects(JSON.parse(saved));
    } else {
      setProjects(INITIAL_PROJECTS);
      localStorage.setItem('archiview_projects', JSON.stringify(INITIAL_PROJECTS));
    }
    setLoading(false);
  }, []);

  const saveProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    localStorage.setItem('archiview_projects', JSON.stringify(newProjects));
  };

  const getProject = (id: string) => projects.find(p => p.id === id);

  const updateProject = (updatedProject: Project) => {
    const updated = projects.map(p => 
      p.id === updatedProject.id ? updatedProject : p
    );
    saveProjects(updated);
  };

  const updateProjectPhases = (projectId: string, phases: ProjectPhase[]) => {
    const project = getProject(projectId);
    if (project) {
      updateProject({
        ...project,
        phases,
        progress: calculateProgress(phases)
      });
    }
  };

  const addProject = (project: Project) => {
    saveProjects([...projects, project]);
  };

  const deleteProject = (id: string) => {
    saveProjects(projects.filter(p => p.id !== id));
  };

  const calculateProgress = (phases: ProjectPhase[]) => {
    const completed = phases.filter(p => p.status === 'completed').length;
    return Math.round((completed / phases.length) * 100) || 0;
  };

  return (
    <ProjectContext.Provider value={{ projects, loading, getProject, updateProjectPhases, updateProject, addProject, deleteProject }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) throw new Error('useProjects must be used within a ProjectProvider');
  return context;
};
