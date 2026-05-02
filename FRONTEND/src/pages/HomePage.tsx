import HeroSearch from '@/components/HeroSearch'
import ProjectsGallery from '@/components/ProjectsGallery'
import projectsMock from '../data/ProjectsMock.ts'
import type { Project } from '@/types';
import { useEffect, useState } from 'react';
import { ProjectModal } from '@/components/ProjectModal';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { CreatePostModal } from '@/components/CreatePostModal';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Background from '@/components/Background.tsx';

export default function HomePage () {
    const { user } = useAuth(); 
    const navigate = useNavigate();
    const [projects, setProjects] = useState<Project[] | undefined>()
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
    useEffect(()=>{
        setProjects(projectsMock)
    },[])

    const handleCreatePost = () => {
      if (user) {
        setIsCreatePostOpen(true);
      } else {
        navigate("/login");
      }
    }
    
    return (
        <div className='pt-30 bg-primary-foreground min-h-screen'>
            <Background/>
            <HeroSearch/>
            <ProjectsGallery Projects={projects} onOpenProject={p=>setSelectedProject(p)}/>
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
            <Button
              className="fixed bottom-6 right-6 z-40 h-16 w-16 rounded-full p-0 shadow-xl bg-green-600 text-white hover:bg-green-700"
              onClick={handleCreatePost}
            >
              <Plus style={{ height: '40px', width: '40px' }} />
            </Button>
        </div>
    )
}
