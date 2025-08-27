// Authentication & Session Management
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  avatar?: string;
  skills?: string[];
  bio?: string;
  portfolio?: string;
  company?: string;
  location?: string;
  github?: string;
  linkedin?: string;
  joinDate: string;
  createdAt?: string;
}

export interface Session {
  user: User;
  token: string;
  expiresAt: number;
}

const STORAGE_KEYS = {
  SESSION: 'devconnect_session',
  USERS: 'devconnect_users',
};

// Default admin user
const defaultAdmin: User = {
  id: 'admin-1',
  email: 'admin@site.com',
  name: 'Admin User',
  role: 'admin',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
  joinDate: new Date().toISOString(),
};

export const initializeDummyData = () => {
  const existingUsers = getStoredUsers();
  if (existingUsers.length === 0) {
    const dummyUsers: User[] = [
      {
        id: 'admin-1',
        name: 'Admin User',
        email: 'admin@site.com',
        role: 'admin',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=admin',
        joinDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      },
      {
        id: 'user-1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=john',
        bio: 'Full-stack developer with 5+ years experience in React, Node.js, and cloud technologies. Passionate about creating scalable web applications.',
        skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB'],
        company: 'Tech Solutions Inc.',
        location: 'San Francisco, CA',
        portfolio: 'https://johndoe.dev',
        github: 'https://github.com/johndoe',
        linkedin: 'https://linkedin.com/in/johndoe',
        joinDate: new Date().toISOString(),
        createdAt: '2023-01-15T00:00:00Z',
      },
      {
        id: 'user-2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=jane',
        bio: 'UI/UX Designer and Frontend Developer specializing in modern, responsive web design. Expert in Figma, React, and design systems.',
        skills: ['UI/UX Design', 'Figma', 'React', 'CSS', 'Adobe Creative Suite'],
        company: 'Design Studio Pro',
        location: 'New York, NY',
        portfolio: 'https://janesmith.design',
        github: 'https://github.com/janesmith',
        linkedin: 'https://linkedin.com/in/janesmith',
        joinDate: new Date().toISOString(),
        createdAt: '2023-02-20T00:00:00Z',
      },
      {
        id: 'user-3',
        name: 'Bob Johnson',
        email: 'bob@example.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=bob',
        bio: 'Data Scientist and Machine Learning Engineer with expertise in Python, TensorFlow, and statistical analysis. PhD in Computer Science.',
        skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'Statistics'],
        company: 'DataTech Analytics',
        location: 'Seattle, WA',
        portfolio: 'https://bobjohnson.ml',
        github: 'https://github.com/bobjohnson',
        linkedin: 'https://linkedin.com/in/bobjohnson',
        joinDate: new Date().toISOString(),
        createdAt: '2023-03-10T00:00:00Z',
      },
      {
        id: 'user-4',
        name: 'Alice Brown',
        email: 'alice@example.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=alice',
        bio: 'Blockchain Developer and Smart Contract Specialist. Expert in Solidity, Web3, and DeFi protocols. Building the future of finance.',
        skills: ['Solidity', 'Web3', 'Ethereum', 'React', 'JavaScript'],
        company: 'CryptoInnovate Labs',
        location: 'Austin, TX',
        portfolio: 'https://alicebrown.crypto',
        github: 'https://github.com/alicebrown',
        linkedin: 'https://linkedin.com/in/alicebrown',
        joinDate: new Date().toISOString(),
        createdAt: '2023-04-05T00:00:00Z',
      },
      {
        id: 'user-5',
        name: 'Charlie Wilson',
        email: 'charlie@example.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=charlie',
        bio: 'DevOps Engineer and Cloud Architect specializing in AWS, Docker, and Kubernetes. Passionate about automation and scalable infrastructure.',
        skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Terraform'],
        company: 'CloudOps Solutions',
        location: 'Denver, CO',
        portfolio: 'https://charliewilson.cloud',
        github: 'https://github.com/charliewilson',
        linkedin: 'https://linkedin.com/in/charliewilson',
        joinDate: new Date().toISOString(),
        createdAt: '2023-05-12T00:00:00Z',
      },
      {
        id: 'user-6',
        name: 'Sarah Rodriguez',
        email: 'sarah@example.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=sarah',
        bio: 'Mobile App Developer with expertise in React Native and Flutter. 4+ years building cross-platform mobile applications.',
        skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Firebase'],
        company: 'MobileFirst Dev',
        location: 'Los Angeles, CA',
        portfolio: 'https://sarahrodriguez.app',
        github: 'https://github.com/sarahrodriguez',
        linkedin: 'https://linkedin.com/in/sarahrodriguez',
        joinDate: new Date().toISOString(),
        createdAt: '2023-06-18T00:00:00Z',
      },
      {
        id: 'user-7',
        name: 'Michael Chen',
        email: 'michael@example.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=michael',
        bio: 'Cybersecurity Specialist and Ethical Hacker. Focused on web application security, penetration testing, and security audits.',
        skills: ['Cybersecurity', 'Penetration Testing', 'Python', 'Network Security', 'OWASP'],
        company: 'SecureNet Consulting',
        location: 'Washington, DC',
        portfolio: 'https://michaelchen.security',
        github: 'https://github.com/michaelchen',
        linkedin: 'https://linkedin.com/in/michaelchen',
        joinDate: new Date().toISOString(),
        createdAt: '2023-07-25T00:00:00Z',
      },
      {
        id: 'user-8',
        name: 'Emma Thompson',
        email: 'emma@example.com',
        role: 'user',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=emma',
        bio: 'Product Manager and Business Analyst with strong technical background. Expert in agile methodologies and product strategy.',
        skills: ['Product Management', 'Agile', 'Business Analysis', 'SQL', 'Data Analysis'],
        company: 'ProductVision Corp',
        location: 'Boston, MA',
        portfolio: 'https://emmathompson.pm',
        github: 'https://github.com/emmathompson',
        linkedin: 'https://linkedin.com/in/emmathompson',
        joinDate: new Date().toISOString(),
        createdAt: '2023-08-30T00:00:00Z',
      },
    ];
    
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(dummyUsers));
  }
};

export const getStoredUsers = (): User[] => {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
};

export const addUser = (user: User): void => {
  const users = getStoredUsers();
  users.push(user);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

export const login = (email: string, password: string): { success: boolean; user?: User; error?: string } => {
  initializeDummyData();
  
  // Check admin credentials
  if (email === 'admin@site.com' && password === 'admin123') {
    const session: Session = {
      user: defaultAdmin,
      token: generateToken(),
      expiresAt: Date.now() + (24 * 60 * 60 * 1000), // 24 hours
    };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
    return { success: true, user: defaultAdmin };
  }

  // For regular users, just check if email exists (simplified auth)
  const users = getStoredUsers();
  const user = users.find(u => u.email === email && u.role === 'user');
  
  if (user) {
    const session: Session = {
      user,
      token: generateToken(),
      expiresAt: Date.now() + (24 * 60 * 60 * 1000),
    };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
    return { success: true, user };
  }

  return { success: false, error: 'Invalid credentials' };
};

export const register = (userData: Omit<User, 'id' | 'role' | 'joinDate'>): { success: boolean; user?: User; error?: string } => {
  const users = getStoredUsers();
  
  if (users.find(u => u.email === userData.email)) {
    return { success: false, error: 'Email already exists' };
  }

  const newUser: User = {
    ...userData,
    id: `user-${Date.now()}`,
    role: 'user',
    joinDate: new Date().toISOString(),
  };

  addUser(newUser);
  
  // Auto login after registration
  const session: Session = {
    user: newUser,
    token: generateToken(),
    expiresAt: Date.now() + (24 * 60 * 60 * 1000),
  };
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  
  return { success: true, user: newUser };
};

export const getCurrentUser = (): User | null => {
  const session = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (!session) return null;

  try {
    const parsedSession: Session = JSON.parse(session);
    if (parsedSession.expiresAt < Date.now()) {
      logout();
      return null;
    }
    return parsedSession.user;
  } catch {
    return null;
  }
};

export const logout = (): void => {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

export const isAdmin = (): boolean => {
  const user = getCurrentUser();
  return user?.role === 'admin';
};

const generateToken = (): string => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};