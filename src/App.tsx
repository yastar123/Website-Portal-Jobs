import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Projects from '@/pages/Projects';
import Dashboard from '@/pages/Dashboard';
import CreateProject from '@/pages/CreateProject';
import AdminDashboard from '@/pages/AdminDashboard';
import ProjectDetail from '@/pages/ProjectDetail';
import UserProfile from '@/pages/UserProfile';
import NotFound from '@/pages/NotFound';
import { initializeDummyData } from '@/lib/auth';
import { initializeDummyProjects } from '@/lib/projects';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    initializeDummyData();
    initializeDummyProjects();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-project" element={<CreateProject />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/profile/:id" element={<UserProfile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
