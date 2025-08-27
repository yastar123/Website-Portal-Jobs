// Project Management System
export interface Project {
  id: string;
  title: string;
  description: string;
  skills: string[];
  deadline: string;
  budget?: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  createdBy: string;
  createdAt: string;
  applications?: Application[];
}

export interface Application {
  id: string;
  projectId: string;
  userId: string;
  userName: string;
  userEmail: string;
  message: string;
  portfolioUrl: string;
  appliedAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}

const STORAGE_KEYS = {
  PROJECTS: 'devconnect_projects',
  APPLICATIONS: 'devconnect_applications',
};

// AI Skill Recommendations (dummy implementation)
export const getSkillRecommendations = (description: string): string[] => {
  const keywords = description.toLowerCase();
  const recommendations: string[] = [];

  if (keywords.includes('website') || keywords.includes('web')) {
    recommendations.push('React', 'JavaScript', 'HTML/CSS');
  }
  if (keywords.includes('mobile') || keywords.includes('app')) {
    recommendations.push('React Native', 'Flutter', 'Swift');
  }
  if (keywords.includes('backend') || keywords.includes('api')) {
    recommendations.push('Node.js', 'Python', 'Database');
  }
  if (keywords.includes('design') || keywords.includes('ui')) {
    recommendations.push('UI/UX', 'Figma', 'Adobe XD');
  }
  if (keywords.includes('data') || keywords.includes('analytics')) {
    recommendations.push('Python', 'SQL', 'Machine Learning');
  }
  if (keywords.includes('blockchain') || keywords.includes('crypto')) {
    recommendations.push('Solidity', 'Web3', 'Smart Contracts');
  }

  return [...new Set(recommendations)]; // Remove duplicates
};

// Initialize with dummy projects
export const initializeDummyProjects = () => {
  const existingProjects = getStoredProjects();
  if (existingProjects.length === 0) {
    const dummyProjects: Project[] = [
      {
        id: 'proj-1',
        title: 'E-commerce Website Development',
        description: 'Need a modern e-commerce website with payment integration, shopping cart, and admin dashboard. The site should be fully responsive and SEO optimized.',
        skills: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
        deadline: '2024-03-15',
        budget: '$2000-$3000',
        category: 'Web Development',
        priority: 'high',
        status: 'open',
        createdBy: 'user-1',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'proj-2',
        title: 'Mobile App UI/UX Design',
        description: 'Looking for a creative designer to create mockups and prototypes for a fitness tracking mobile app. Need modern, clean design with great user experience.',
        skills: ['UI/UX', 'Figma', 'Prototyping', 'Mobile Design'],
        deadline: '2024-02-28',
        budget: '$800-$1200',
        category: 'Design',
        priority: 'medium',
        status: 'open',
        createdBy: 'user-2',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: 'proj-3',
        title: 'Data Analytics Dashboard',
        description: 'Build a comprehensive analytics dashboard for business metrics. Should include charts, filters, and export functionality.',
        skills: ['Python', 'React', 'D3.js', 'SQL'],
        deadline: '2024-04-01',
        budget: '$1500-$2500',
        category: 'Data Science',
        priority: 'medium',
        status: 'in-progress',
        createdBy: 'user-3',
        createdAt: new Date(Date.now() - 172800000).toISOString(),
      },
      {
        id: 'proj-4',
        title: 'Blockchain DApp Development',
        description: 'Create a decentralized application for NFT marketplace. Need smart contract development and frontend integration.',
        skills: ['Solidity', 'Web3', 'React', 'Ethereum'],
        deadline: '2024-05-15',
        budget: '$3000-$5000',
        category: 'Blockchain',
        priority: 'high',
        status: 'open',
        createdBy: 'user-4',
        createdAt: new Date(Date.now() - 259200000).toISOString(),
      },
      {
        id: 'proj-5',
        title: 'DevOps Pipeline Setup',
        description: 'Set up CI/CD pipeline with Docker, Kubernetes, and monitoring tools for a microservices architecture.',
        skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
        deadline: '2024-03-30',
        budget: '$1200-$2000',
        category: 'DevOps',
        priority: 'medium',
        status: 'open',
        createdBy: 'user-5',
        createdAt: new Date(Date.now() - 345600000).toISOString(),
      },
    ];
    
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(dummyProjects));
  }
};

export const getStoredProjects = (): Project[] => {
  const projects = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  return projects ? JSON.parse(projects) : [];
};

export const addProject = (project: Omit<Project, 'id' | 'createdAt'>): Project => {
  const projects = getStoredProjects();
  const newProject: Project = {
    ...project,
    id: `proj-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  
  projects.push(newProject);
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  return newProject;
};

export const deleteProject = (projectId: string): boolean => {
  const projects = getStoredProjects();
  const filteredProjects = projects.filter(p => p.id !== projectId);
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(filteredProjects));
  return true;
};

export const updateProjectStatus = (projectId: string, status: Project['status']): boolean => {
  const projects = getStoredProjects();
  const projectIndex = projects.findIndex(p => p.id === projectId);
  
  if (projectIndex !== -1) {
    projects[projectIndex].status = status;
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    return true;
  }
  return false;
};

// Application Management
export const getStoredApplications = (): Application[] => {
  const applications = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
  return applications ? JSON.parse(applications) : [];
};

export const addApplication = (application: Omit<Application, 'id' | 'appliedAt' | 'status'>): Application => {
  const applications = getStoredApplications();
  const newApplication: Application = {
    ...application,
    id: `app-${Date.now()}`,
    appliedAt: new Date().toISOString(),
    status: 'pending',
  };
  
  applications.push(newApplication);
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
  return newApplication;
};

export const getUserApplications = (userId: string): Application[] => {
  return getStoredApplications().filter(app => app.userId === userId);
};

export const getProjectApplications = (projectId: string): Application[] => {
  return getStoredApplications().filter(app => app.projectId === projectId);
};