import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  Eye
} from 'lucide-react';
import { Project } from '@/lib/projects';
import { getCurrentUser, getStoredUsers } from '@/lib/auth';
import { addApplication } from '@/lib/projects';
import { useToast } from '@/hooks/use-toast';

interface ProjectCardProps {
  project: Project;
  showApplyButton?: boolean;
  onApply?: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ 
  project, 
  showApplyButton = true,
  onApply 
}) => {
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
  const [applicationData, setApplicationData] = useState({
    message: '',
    portfolioUrl: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { toast } = useToast();
  const currentUser = getCurrentUser();
  const users = getStoredUsers();
  const projectCreator = users.find(u => u.id === project.createdBy);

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
      onApply?.();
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
      <Card className="group hover:shadow-elegant transition-shadow duration-300 border-border/50 hover:border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2">
                {project.title}
              </h3>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant={getPriorityColor(project.priority)}>
                  {project.priority}
                </Badge>
                <Badge variant={getStatusColor(project.status)}>
                  {project.status}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {project.category}
                </Badge>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              {project.budget && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4 mr-1" />
                  {project.budget}
                </div>
              )}
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock className="h-4 w-4 mr-1" />
                {formatDeadline(project.deadline)}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pb-4">
          <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
            {project.description}
          </p>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium mb-2">Required Skills:</p>
              <div className="flex flex-wrap gap-1">
                {project.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {projectCreator && (
              <div className="flex items-center gap-2 pt-2 border-t border-border/50">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={projectCreator.avatar} />
                  <AvatarFallback className="text-xs">
                    {projectCreator.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-muted-foreground">
                  by {projectCreator.name}
                </span>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="pt-0 gap-2">
          <Link to={`/projects/${project.id}`} className="flex-1">
            <Button variant="outline" className="w-full flex items-center gap-2">
              <Eye className="h-4 w-4" />
              View Details
            </Button>
          </Link>
          {showApplyButton && currentUser && project.status === 'open' && (
            <Button 
              className="flex-1 flex items-center gap-2"
              onClick={() => setIsApplyDialogOpen(true)}
            >
              <Send className="h-4 w-4" />
              Apply
            </Button>
          )}
        </CardFooter>
      </Card>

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

export default ProjectCard;