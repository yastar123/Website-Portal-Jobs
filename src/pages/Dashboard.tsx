import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Briefcase,
  Clock,
  CheckCircle,
  FileText,
  Plus,
  Eye,
  Calendar,
  DollarSign,
  User,
  Settings,
  TrendingUp,
} from 'lucide-react';
import StatsCard from '@/components/StatsCard';
import ProjectCard from '@/components/ProjectCard';
import { getCurrentUser } from '@/lib/auth';
import { getStoredProjects, getUserApplications, initializeDummyProjects } from '@/lib/projects';

const Dashboard = () => {
  const currentUser = getCurrentUser();
  const [refreshKey, setRefreshKey] = useState(0);

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <CardContent>
            <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
            <p className="text-muted-foreground mb-4">Please login to access your dashboard.</p>
            <Link to="/login">
              <Button>Go to Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Initialize data
  initializeDummyProjects();
  const allProjects = getStoredProjects();
  const myProjects = allProjects.filter(p => p.createdBy === currentUser.id);
  const myApplications = getUserApplications(currentUser.id);

  // Calculate stats
  const stats = {
    myProjects: myProjects.length,
    myApplications: myApplications.length,
    openProjects: myProjects.filter(p => p.status === 'open').length,
    pendingApplications: myApplications.filter(a => a.status === 'pending').length,
  };

  // Recent activity
  const recentProjects = allProjects
    .filter(p => p.status === 'open')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  const handleProjectApply = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {currentUser.name}!</h1>
            <p className="text-muted-foreground mt-2">
              Here's what's happening with your projects and applications.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/projects">
              <Button variant="outline" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Browse Projects
              </Button>
            </Link>
            <Link to="/projects/new">
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                New Project
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="My Projects"
            value={stats.myProjects}
            description="Projects you've created"
            icon={Briefcase}
            trend={{ value: "+12%", isPositive: true }}
          />
          <StatsCard
            title="Applications"
            value={stats.myApplications}
            description="Project applications sent"
            icon={FileText}
            trend={{ value: "+8%", isPositive: true }}
          />
          <StatsCard
            title="Open Projects"
            value={stats.openProjects}
            description="Your active listings"
            icon={Clock}
          />
          <StatsCard
            title="Pending Reviews"
            value={stats.pendingApplications}
            description="Awaiting responses"
            icon={CheckCircle}
          />
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="my-projects">My Projects ({myProjects.length})</TabsTrigger>
            <TabsTrigger value="applications">Applications ({myApplications.length})</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Recent Open Projects
                </CardTitle>
              </CardHeader>
              <CardContent>
                {recentProjects.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {recentProjects.map((project) => (
                      <ProjectCard 
                        key={`${project.id}-${refreshKey}`} 
                        project={project} 
                        onApply={handleProjectApply}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No recent projects available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="my-projects" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">My Projects</h2>
              <Link to="/projects/new">
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Create New Project
                </Button>
              </Link>
            </div>

            {myProjects.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myProjects.map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    showApplyButton={false}
                  />
                ))}
              </div>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start by creating your first project
                  </p>
                  <Link to="/projects/new">
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Create Project
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <h2 className="text-2xl font-bold">My Applications</h2>

            {myApplications.length > 0 ? (
              <div className="space-y-4">
                {myApplications.map((application) => {
                  const project = allProjects.find(p => p.id === application.projectId);
                  if (!project) return null;

                  return (
                    <Card key={application.id}>
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">{project.title}</h3>
                              <Badge 
                                variant={
                                  application.status === 'pending' ? 'secondary' :
                                  application.status === 'accepted' ? 'default' : 'destructive'
                                }
                              >
                                {application.status}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground text-sm mb-3">
                              Applied on {new Date(application.appliedAt).toLocaleDateString()}
                            </p>
                            <div className="bg-muted p-3 rounded-lg mb-3">
                              <p className="text-sm font-medium mb-1">Your Message:</p>
                              <p className="text-sm text-muted-foreground">{application.message}</p>
                            </div>
                            {application.portfolioUrl && (
                              <p className="text-sm">
                                <span className="font-medium">Portfolio:</span>{' '}
                                <a 
                                  href={application.portfolioUrl} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-primary hover:underline"
                                >
                                  {application.portfolioUrl}
                                </a>
                              </p>
                            )}
                          </div>
                          <div className="ml-4">
                            <Link to={`/projects/${project.id}`}>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-2" />
                                View Project
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No applications yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Browse projects and start applying to opportunities
                  </p>
                  <Link to="/projects">
                    <Button>
                      <Briefcase className="mr-2 h-4 w-4" />
                      Browse Projects
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={currentUser.avatar} />
                    <AvatarFallback className="text-lg">
                      {currentUser.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-1">{currentUser.name}</h3>
                    <p className="text-muted-foreground mb-4">{currentUser.email}</p>
                    
                    {currentUser.bio && (
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Bio</h4>
                        <p className="text-muted-foreground">{currentUser.bio}</p>
                      </div>
                    )}

                    {currentUser.skills && currentUser.skills.length > 0 && (
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {currentUser.skills.map((skill, index) => (
                            <Badge key={index} variant="secondary">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {currentUser.portfolio && (
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Portfolio</h4>
                        <a 
                          href={currentUser.portfolio} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {currentUser.portfolio}
                        </a>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <Button variant="outline" className="flex items-center gap-2">
                        <Settings className="h-4 w-4" />
                        Edit Profile
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;