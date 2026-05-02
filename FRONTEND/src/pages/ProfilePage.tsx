
import { useState,useEffect } from 'react';
import { useParams, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usersMock } from '@/data/UsersMock'; 
import { projectsMock } from '@/data/ProjectsMock'; 
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectModal } from '@/components/ProjectModal';
import { type Project } from '@/types';

export default function ProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const { user: loggedInUser } = useAuth();
  const profileId = Number(id);//Tem que converter pra número pq ele vem como string
useEffect(() => {
    if (loggedInUser && loggedInUser.id === profileId) {
      navigate('/user', { replace: true });
    }
  }, [loggedInUser, profileId, navigate]);
  const userProfile = usersMock.find(user => user.id === profileId);
  const userPosts = projectsMock.filter(
    project => project.author.id === profileId
  );

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  if (!userProfile) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="px-30 py-20"> 
      
      <Card className="w-full rounded-none">
        <CardContent className="flex items-center gap-6 p-6">
          <Avatar className="h-24 w-24">
            <AvatarImage 
              src={userProfile.avatarUrl} 
              alt={userProfile.name}
              className='object-cover'/>
            <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="grow space-y-2">
            <h1 className="text-3xl font-bold">{userProfile.name}</h1>
            <p className="text-muted-foreground">{userProfile.email}</p>
            <p>{userProfile.bio}</p>
            {/* Depois tem que ver a bio aqui também, mas teria que mecher nos dados do mock*/}
          </div>
        </CardContent>
      </Card>

      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          <aside className="lg:col-span-1">
            <Card className=' bg-gray-50'>
              <CardHeader>
                <CardTitle>Amigos de {userProfile.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  (Amigos mocados em breve)
                </p>
              </CardContent>
            </Card>
          </aside>
          <main className="lg:col-span-3 border-2 p-10">
            <h2 className="text-2xl font-bold mb-4">Projetos de {userProfile.name}</h2>
            {userPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {userPosts.map((post) => (
                  <ProjectCard 
                    key={post.id} 
                    project={post} 
                    onOpen={() => setSelectedProject(post)} 
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-6">
                  <p>{userProfile.name} ainda não fez nenhum post.</p>
                </CardContent>
              </Card>
            )}
          </main>
        </div>
      </div>

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          isOpen={!!selectedProject} 
          onClose={() => setSelectedProject(null)}
      />
      )}
    </div>
  );
}