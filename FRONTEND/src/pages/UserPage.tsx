import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import { UserCard } from "@/components/UserCard";
import { useAuth } from "@/contexts/AuthContext";
import { projectsMock } from "@/data/ProjectsMock"; 
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectCard } from "@/components/ProjectCard"; 
import { ProjectModal } from "@/components/ProjectModal"; 
import { type Project } from "@/types";
import { CreatePostModal } from '@/components/CreatePostModal';

export default function UserPage() {
  const { user } = useAuth(); 
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const myPosts = user
    ? projectsMock.filter((project) => project.author.id === user.id)
    : [];
  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };
    const handleCreatePost = () => {
    setIsCreatePostOpen(true);
  };
  return (
    user ? (
    <div className="px-30 py-20">
      <UserCard /> 

      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          <aside className="lg:col-span-1">
            <Card className=' bg-gray-50'>
              <CardHeader>
                <CardTitle>Amigos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Você ainda não adicionou amigos.
                </p>
                {/*  Aqui vamos pos os amigos no futuro, talvez uma lista que de pra abrir direto o perfil de alguem*/}
              </CardContent>
            </Card>
          </aside>

          <main className="lg:col-span-3 border-2 p-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold mb-4">Meus Posts</h2>
              <Button className="cursor-pointer" onClick={handleCreatePost}>
                <Plus className="mr-2 h-4 w-4" />
                Criar Novo Post
              </Button>
            </div>
            {myPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {myPosts.map((post) => (
                  <ProjectCard
                    key={post.id}
                    project={post}
                    onOpen={handleOpenProject}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-6">
                  <p>Nenhum post para exibir.</p>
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
      <CreatePostModal 
        isOpen={isCreatePostOpen} 
        onClose={() => setIsCreatePostOpen(false)} 
      />
    </div>

        ) : (
          <div className="pt-20 flex items-center justify-center h-screen">
            <Card className="w-full max-w-md text-center"> 
            <p className="p-6">
              Você precisa estar logado para acessar sua página de usuário.
            </p>
            </Card>
            </div>
        )
    );
};