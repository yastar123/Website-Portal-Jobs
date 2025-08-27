import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Calendar,
  DollarSign,
  Clock,
  User,
  MapPin,
  Send,
  ArrowLeft,
  Building,
  Mail,
  Phone,
  Star,
  Users,
  Briefcase
} from 'lucide-react';
import { Project, getStoredProjects, addApplication, getProjectApplications } from '@/lib/projects';
import { getCurrentUser, getStoredUsers } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [project, setProject] = useState<Project | null>(null);
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
  const [applicationData, setApplicationData] = useState({
    message: '',
    portfolioUrl: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const currentUser = getCurrentUser();
  const users = getStoredUsers();

  useEffect(() => {
    if (id) {
      const projects = getStoredProjects();
      const foundProject = projects.find(p => p.id === id);
      setProject(foundProject || null);
    }
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <Button onClick={() => navigate('/projects')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  const projectCreator = users.find(u => u.id === project.createdBy);
  const applications = getProjectApplications(project.id);
  const userHasApplied = currentUser ? applications.some(app => app.userId === currentUser.id) : false;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'default';
      case 'in-progress': return 'secondary';
      case 'completed': return 'outline';
      case 'cancelled': return 'destructive';
      default: return 'secondary';
    }
  };

  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `${diffDays} days left`;
  };

  const handleApply = async () => {
    if (!currentUser) {
      toast({
        title: "Authentication required",
        description: "Please login to apply for projects.",
        variant: "destructive",
      });
      return;
    }

    if (!applicationData.message.trim()) {
      toast({
        title: "Message required",
        description: "Please provide a message with your application.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      addApplication({
        projectId: project.id,
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        message: applicationData.message,
        portfolioUrl: applicationData.portfolioUrl,
      });

      toast({
        title: "Application submitted!",
        description: "Your application has been sent to the project owner.",
      });

      setIsApplyDialogOpen(false);
      setApplicationData({ message: '', portfolioUrl: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Navigation */}
          <div className="mb-6">
            <Button variant="ghost" onClick={() => navigate('/projects')} className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Button>
          </div>

          {/* Project Header */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant={getPriorityColor(project.priority)}>
                      {project.priority} priority
                    </Badge>
                    <Badge variant={getStatusColor(project.status)}>
                      {project.status}
                    </Badge>
                    <Badge variant="outline">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex flex-col gap-3 lg:items-end">
                  {project.budget && (
                    <div className="flex items-center text-lg font-semibold text-primary">
                      <DollarSign className="h-5 w-5 mr-1" />
                      {project.budget}
                    </div>
                  )}
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2" />
                    {formatDeadline(project.deadline)}
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    Deadline: {new Date(project.deadline).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Users className="h-4 w-4 mr-2" />
                    {applications.length} Applications
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Project Description</h2>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {project.description}
                  </p>
                </CardContent>
              </Card>

              {/* Required Skills */}
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Required Skills</h2>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Project Timeline */}
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Project Timeline</h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Posted</span>
                      <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Deadline</span>
                      <span className="font-medium">{new Date(project.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Apply Section */}
              {currentUser && project.status === 'open' && (
                <Card>
                  <CardHeader>
                    <h3 className="text-lg font-semibold">Ready to Apply?</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {userHasApplied ? (
                      <div className="text-center py-4">
                        <div className="text-primary mb-2">✓</div>
                        <p className="text-sm text-muted-foreground">You've already applied to this project</p>
                      </div>
                    ) : (
                      <Button 
                        className="w-full"
                        onClick={() => setIsApplyDialogOpen(true)}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Apply for Project
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Project Owner */}
              {projectCreator && (
                <Card>
                  <CardHeader>
                    <h3 className="text-lg font-semibold">Project Owner</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={projectCreator.avatar} />
                        <AvatarFallback>
                          {projectCreator.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">{projectCreator.name}</h4>
                        <p className="text-sm text-muted-foreground">{projectCreator.role}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{projectCreator.email}</span>
                      </div>
                      {projectCreator.company && (
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          <span>{projectCreator.company}</span>
                        </div>
                      )}
                      {projectCreator.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{projectCreator.location}</span>
                        </div>
                      )}
                    </div>

                    <Separator className="my-4" />
                    
                    <Link to={`/profile/${projectCreator.id}`}>
                      <Button variant="outline" className="w-full">
                        <User className="h-4 w-4 mr-2" />
                        View Profile
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )}

              {/* Project Stats */}
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold">Project Stats</h3>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Applications</span>
                    <span className="font-medium">{applications.length}</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Views</span>
                    <span className="font-medium">{Math.floor(Math.random() * 100) + 20}</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Posted</span>
                    <span className="font-medium">{new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Dialog */}
      <Dialog open={isApplyDialogOpen} onOpenChange={setIsApplyDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Apply for Project</DialogTitle>
            <DialogDescription>
              Submit your application for "{project.title}". Make sure to highlight your relevant experience.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="message">Application Message *</Label>
              <Textarea
                id="message"
                placeholder="Tell the project owner why you're the perfect fit for this project..."
                value={applicationData.message}
                onChange={(e) => setApplicationData(prev => ({ ...prev, message: e.target.value }))}
                className="min-h-[120px]"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="portfolio">Portfolio/Website URL</Label>
              <Input
                id="portfolio"
                type="url"
                placeholder="https://your-portfolio.com"
                value={applicationData.portfolioUrl}
                onChange={(e) => setApplicationData(prev => ({ ...prev, portfolioUrl: e.target.value }))}
              />
            </div>
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsApplyDialogOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleApply}
              disabled={isSubmitting || !applicationData.message.trim()}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ProjectDetail;