import { useState, useEffect } from "react";
import projects from '../data/ProjectsMock.ts'
import users from '../data/UsersMock.ts'
import { ProjectModal } from '@/components/ProjectModal';
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { ProjectCard } from '@/components/ProjectCard'
import { Search } from 'lucide-react'
import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs.tsx"
import UserCardInfo from "@/components/UserCardInfo.tsx"

export default function SearchPage () {
    const [searchParams, setSearchParams] = useSearchParams();
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
    const [inputValue, setInputValue] = useState(searchParams.get("q") || "");
    const searchQuery = searchParams.get("q") || "";

    const navigate = useNavigate()
    useEffect(() => {
        const query = searchParams.get("q");
        if (query) {
            setInputValue(query);
        }
    }, [searchParams]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            setSearchParams({ q: inputValue.trim() });
        }
    };

    const filteredProjects = projects.filter((project) => {
        if (!searchQuery.trim()) return true;
        
        const query = searchQuery.toLowerCase();
        const matchesTitle = project.title.toLowerCase().includes(query);
        const matchesDescription = project.content.toLowerCase().includes(query);
        const matchesTags = project.tags.some(tag => tag.toLowerCase().includes(query));
        
        return matchesTitle || matchesDescription || matchesTags;
    });

    const filteredUsers = users.filter((user) => {
        if (!searchQuery.trim()) return true;
    
        const query = searchQuery.toLowerCase();
        const matchesName = user.name.toLowerCase().includes(query);
        const matchesUsername = user.name.toLowerCase().includes(query); 

        return matchesName || matchesUsername 
    });

    return (
        <div className="min-h-screen">
            <main className="pt-24 pb-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto mb-12">
                        <h1 className="text-3xl font-bold text-foreground mb-6">Resultados da Busca</h1>
                        <form 
                            onSubmit={handleSubmit} 
                            className="relative flex flex-row gap-3 mb-4">
                            <Input
                                type="text"
                                placeholder="Pesquisar..."
                                className="px-4 py-2 text-md border-primary rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                            />
                            <Button 
                                type="submit"
                                className="cursor-pointer">
                                <Search />Pesquisar
                            </Button>
                        </form>
                    </div>

                {searchQuery && (
                    <p className="text-muted-foreground mb-6">
                        {filteredProjects.length} {filteredProjects.length === 1 ? 'resultado' : 'resultados'} para "{searchQuery}"
                    </p>
                )}
                <Tabs defaultValue="projects" className="w-full">
                    <TabsList className="mb-6">
                    <TabsTrigger value="projects">
                        Projetos ({filteredProjects.length})
                    </TabsTrigger>
                    <TabsTrigger value="users">
                        Usuários ({filteredUsers.length})
                    </TabsTrigger>
                    </TabsList>

                    <TabsContent value="projects">
                    {filteredProjects.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProjects.map((project) => (
                            <ProjectCard 
                            project={project}
                            onOpen={() => setSelectedProject(project)}
                            />
                        ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">
                            Nenhum projeto encontrado para "{searchQuery}"
                        </p>
                        <p className="text-muted-foreground text-sm mt-2">
                            Tente buscar por outros termos ou tags
                        </p>
                        </div>
                    )}
                    </TabsContent>

                    <TabsContent value="users">
                    {filteredUsers.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredUsers.map((user) => <UserCardInfo user={user} onClick={()=>navigate(`/perfil/${user.id}`)}/>)}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">
                            Nenhum usuário encontrado para "{searchQuery}"
                        </p>
                        <p className="text-muted-foreground text-sm mt-2">
                            Tente buscar por outros termos ou tags
                        </p>
                        </div>
                    )}
                    </TabsContent>
                </Tabs>

                {!searchQuery && (
                    <div className="text-center py-20">
                    <p className="text-muted-foreground text-lg">
                        Digite algo na busca para ver os resultados
                    </p>
                    <Link 
                        to="/" 
                        className="inline-block mt-6 text-primary hover:text-primary-dark underline"
                    >
                        Voltar para a página inicial
                    </Link>
                    </div>
                )}
                </div>
            </main>

            {selectedProject && (
                <ProjectModal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                project={selectedProject}
                />
            )}
        </div>
    );
};