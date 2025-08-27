import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Users, 
  Briefcase, 
  Zap, 
  Shield,
  Code2,
  Rocket,
  Star,
  CheckCircle
} from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { getStoredProjects, initializeDummyProjects } from '@/lib/projects';
import { getCurrentUser } from '@/lib/auth';

const Home = () => {
  const currentUser = getCurrentUser();
  
  // Initialize dummy data
  initializeDummyProjects();
  const allProjects = getStoredProjects();
  const featuredProjects = allProjects.filter(p => p.status === 'open').slice(0, 3);

  const features = [
    {
      icon: Code2,
      title: 'Find Amazing Projects',
      description: 'Browse through hundreds of exciting development projects and find the perfect match for your skills.',
    },
    {
      icon: Users,
      title: 'Connect with Talent',
      description: 'Post your projects and connect with skilled developers, designers, and freelancers worldwide.',
    },
    {
      icon: Zap,
      title: 'AI-Powered Matching',
      description: 'Our smart system recommends the best skills and matches based on project requirements.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Built with security in mind, ensuring safe transactions and reliable project delivery.',
    }
  ];

  const stats = [
    { number: '10K+', label: 'Active Projects' },
    { number: '5K+', label: 'Developers' },
    { number: '98%', label: 'Success Rate' },
    { number: '24/7', label: 'Support' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-subtle"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              🚀 #1 Developer Platform
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Connect. Build. Succeed.
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              The ultimate platform for developers to find exciting projects, showcase their skills, 
              and build amazing solutions with clients worldwide.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            {currentUser ? (
              <>
                <Link to="/projects">
                  <Button size="lg" className="group">
                    Browse Projects
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/projects/new">
                  <Button size="lg" variant="outline">
                    Post a Project
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/register">
                  <Button size="lg" className="group">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/projects">
                  <Button size="lg" variant="outline">
                    Browse Projects
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="py-16 px-4 bg-card">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover exciting opportunities and start building amazing projects with top clients.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            <div className="text-center">
              <Link to="/projects">
                <Button variant="outline" size="lg">
                  View All Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose DevConnect?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to succeed as a developer or find the perfect talent for your projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center group hover:shadow-elegant transition-shadow">
                  <CardContent className="pt-6">
                    <div className="bg-gradient-primary p-3 rounded-lg w-fit mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Rocket className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl opacity-90 mb-8">
            Join thousands of developers and clients building the future together.
          </p>
          
          {!currentUser ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" variant="secondary">
                  Join as Developer
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  Post a Project
                </Button>
              </Link>
            </div>
          ) : (
            <Link to="/dashboard">
              <Button size="lg" variant="secondary">
                Go to Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;