import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Mail,
  MapPin,
  Building,
  Calendar,
  Github,
  Linkedin,
  Globe,
  Star,
  Award,
  Users,
  Code,
  Briefcase,
  Clock,
  CheckCircle
} from 'lucide-react';
import { getStoredUsers, User } from '@/lib/auth';
import { getStoredProjects, getUserApplications } from '@/lib/projects';

const UserProfile = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [userProjects, setUserProjects] = useState<any[]>([]);
  const [userApplications, setUserApplications] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      const users = getStoredUsers();
      const foundUser = users.find(u => u.id === id);
      setUser(foundUser || null);

      if (foundUser) {
        // Get user's created projects
        const projects = getStoredProjects();
        const createdProjects = projects.filter(p => p.createdBy === foundUser.id);
        setUserProjects(createdProjects);

        // Get user's applications
        const applications = getUserApplications(foundUser.id);
        setUserApplications(applications);
      }
    }
  }, [id]);

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">User Not Found</h2>
          <p className="text-muted-foreground">The user profile you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const completedProjects = userProjects.filter(p => p.status === 'completed').length;
  const activeProjects = userProjects.filter(p => p.status === 'in-progress').length;
  const totalApplications = userApplications.length;
  const memberSince = new Date(user.createdAt || '2024-01-01').getFullYear();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Avatar and Basic Info */}
              <div className="flex flex-col items-center md:items-start gap-4">
                <Avatar className="h-32 w-32">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="text-2xl">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="text-center md:text-left">
                  <h1 className="text-3xl font-bold">{user.name}</h1>
                  <p className="text-xl text-muted-foreground mb-2">{user.role}</p>
                  {user.company && (
                    <div className="flex items-center gap-2 text-muted-foreground justify-center md:justify-start">
                      <Building className="h-4 w-4" />
                      <span>{user.company}</span>
                    </div>
                  )}
                  {user.location && (
                    <div className="flex items-center gap-2 text-muted-foreground mt-1 justify-center md:justify-start">
                      <MapPin className="h-4 w-4" />
                      <span>{user.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Profile Details */}
              <div className="flex-1 space-y-4">
                {/* Bio */}
                <div>
                  <h3 className="font-semibold mb-2">About</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {user.bio || `Experienced ${user.role.toLowerCase()} with a passion for creating innovative solutions. Specialized in modern web development and always eager to take on new challenges.`}
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="font-semibold mb-2">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.skills?.map((skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    )) || (
                      ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Python'].map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))
                    )}
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h3 className="font-semibold mb-2">Contact</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{user.email}</span>
                    </div>
                    {user.portfolio && (
                      <div className="flex items-center gap-2 text-sm">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <a href={user.portfolio} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          Portfolio Website
                        </a>
                      </div>
                    )}
                    {user.github && (
                      <div className="flex items-center gap-2 text-sm">
                        <Github className="h-4 w-4 text-muted-foreground" />
                        <a href={user.github} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          GitHub Profile
                        </a>
                      </div>
                    )}
                    {user.linkedin && (
                      <div className="flex items-center gap-2 text-sm">
                        <Linkedin className="h-4 w-4 text-muted-foreground" />
                        <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          LinkedIn Profile
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Member Since */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Member since {memberSince}</span>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:w-48">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-primary">{completedProjects}</div>
                    <div className="text-sm text-muted-foreground">Completed</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-primary">{activeProjects}</div>
                    <div className="text-sm text-muted-foreground">Active</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-primary">{totalApplications}</div>
                    <div className="text-sm text-muted-foreground">Applications</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-primary">4.9</div>
                    <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
                      <Star className="h-3 w-3 fill-current" />
                      Rating
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Section */}
        <Tabs defaultValue="projects" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="projects" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Projects ({userProjects.length})
            </TabsTrigger>
            <TabsTrigger value="applications" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Applications ({totalApplications})
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Reviews
            </TabsTrigger>
          </TabsList>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-4">
            {userProjects.length > 0 ? (
              <div className="grid gap-4">
                {userProjects.map((project) => (
                  <Card key={project.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{project.title}</h3>
                          <p className="text-muted-foreground text-sm mt-1 line-clamp-2">
                            {project.description}
                          </p>
                        </div>
                        <Badge variant={project.status === 'completed' ? 'default' : 'secondary'}>
                          {project.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.skills.slice(0, 4).map((skill: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {project.skills.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.skills.length - 4} more
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                        {project.budget && <span>{project.budget}</span>}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-8">
                  <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">No Projects Yet</h3>
                  <p className="text-muted-foreground">This user hasn't created any projects yet.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-4">
            {userApplications.length > 0 ? (
              <div className="grid gap-4">
                {userApplications.map((application) => {
                  const project = getStoredProjects().find(p => p.id === application.projectId);
                  return (
                    <Card key={application.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">{project?.title || 'Unknown Project'}</h3>
                            <p className="text-sm text-muted-foreground">
                              Applied {new Date(application.appliedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant={
                            application.status === 'accepted' ? 'default' : 
                            application.status === 'rejected' ? 'destructive' : 'secondary'
                          }>
                            {application.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {application.message}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-8">
                  <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">No Applications Yet</h3>
                  <p className="text-muted-foreground">This user hasn't applied to any projects yet.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-4">
            <div className="grid gap-4">
              {/* Dummy reviews */}
              {[
                {
                  id: 1,
                  reviewer: "Sarah Johnson",
                  rating: 5,
                  project: "E-commerce Website",
                  comment: "Excellent work! Delivered on time and exceeded expectations. Great communication throughout the project.",
                  date: "2024-01-15"
                },
                {
                  id: 2,
                  reviewer: "Mike Chen",
                  rating: 5,
                  project: "Mobile App Backend",
                  comment: "Very professional and skilled developer. The API was well-documented and performed flawlessly.",
                  date: "2024-01-08"
                },
                {
                  id: 3,
                  reviewer: "Emily Rodriguez",
                  rating: 4,
                  project: "Data Visualization Dashboard",
                  comment: "Good work overall. Minor revisions were needed but the final result was solid.",
                  date: "2023-12-20"
                }
              ].map((review) => (
                <Card key={review.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{review.reviewer}</h4>
                        <p className="text-sm text-muted-foreground">{review.project}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {review.comment}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(review.date).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default UserProfile;