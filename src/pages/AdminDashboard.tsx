import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Users, Briefcase, Trash2, Eye, Shield, TrendingUp, Calendar } from 'lucide-react';
import StatsCard from '@/components/StatsCard';
import { getCurrentUser, getStoredUsers, isAdmin } from '@/lib/auth';
import { getStoredProjects, deleteProject, initializeDummyProjects } from '@/lib/projects';
import { useToast } from '@/hooks/use-toast';

const AdminDashboard = () => {
  const [deleteProjectId, setDeleteProjectId] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  
  const currentUser = getCurrentUser();
  const { toast } = useToast();

  if (!currentUser || !isAdmin()) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <CardContent>
            <Shield className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
            <p className="text-muted-foreground mb-4">
              You need admin privileges to access this dashboard.
            </p>
            <Link to="/dashboard">
              <Button>Go to Dashboard</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Initialize data
  initializeDummyProjects();
  const allProjects = getStoredProjects();
  const allUsers = getStoredUsers();

  const stats = {
    totalUsers: allUsers.filter(u => u.role === 'user').length,
    totalProjects: allProjects.length,
    openProjects: allProjects.filter(p => p.status === 'open').length,
    completedProjects: allProjects.filter(p => p.status === 'completed').length,
  };

  const handleDeleteProject = (projectId: string) => {
    try {
      deleteProject(projectId);
      toast({
        title: "Project deleted",
        description: "The project has been successfully removed.",
      });
      setRefreshKey(prev => prev + 1);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete project. Please try again.",
        variant: "destructive",
      });
    }
    setDeleteProjectId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage users, projects, and platform settings</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Users"
            value={stats.totalUsers}
            description="Registered developers"
            icon={Users}
            trend={{ value: "+15%", isPositive: true }}
          />
          <StatsCard
            title="Total Projects"
            value={stats.totalProjects}
            description="All projects posted"
            icon={Briefcase}
            trend={{ value: "+8%", isPositive: true }}
          />
          <StatsCard
            title="Open Projects"
            value={stats.openProjects}
            description="Active listings"
            icon={TrendingUp}
          />
          <StatsCard
            title="Completed"
            value={stats.completedProjects}
            description="Successfully finished"
            icon={Calendar}
          />
        </div>

        {/* Main Content */}
        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="projects">Projects ({allProjects.length})</TabsTrigger>
            <TabsTrigger value="users">Users ({stats.totalUsers})</TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>All Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Project</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allProjects.map((project) => {
                        const creator = allUsers.find(u => u.id === project.createdBy);
                        return (
                          <TableRow key={project.id}>
                            <TableCell>
                              <div>
                                <div className="font-medium line-clamp-1">{project.title}</div>
                                <div className="text-sm text-muted-foreground">
                                  by {creator?.name || 'Unknown'}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{project.category}</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant={
                                project.status === 'open' ? 'default' :
                                project.status === 'in-progress' ? 'secondary' :
                                project.status === 'completed' ? 'outline' : 'destructive'
                              }>
                                {project.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant={
                                project.priority === 'high' ? 'destructive' :
                                project.priority === 'medium' ? 'default' : 'secondary'
                              }>
                                {project.priority}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {new Date(project.createdAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="destructive"
                                  onClick={() => setDeleteProjectId(project.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Registered Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead>Projects</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allUsers.filter(u => u.role === 'user').map((user) => {
                        const userProjects = allProjects.filter(p => p.createdBy === user.id);
                        return (
                          <TableRow key={user.id}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage src={user.avatar} />
                                  <AvatarFallback className="text-xs">
                                    {user.name.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium">{user.name}</div>
                                  {user.skills && user.skills.length > 0 && (
                                    <div className="text-sm text-muted-foreground">
                                      {user.skills.slice(0, 2).join(', ')}
                                      {user.skills.length > 2 && '...'}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">{user.email}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">{user.role}</Badge>
                            </TableCell>
                            <TableCell className="text-sm">
                              {new Date(user.joinDate).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <span className="text-sm font-medium">
                                {userProjects.length} projects
                              </span>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteProjectId} onOpenChange={() => setDeleteProjectId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this project? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteProjectId && handleDeleteProject(deleteProjectId)}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminDashboard;