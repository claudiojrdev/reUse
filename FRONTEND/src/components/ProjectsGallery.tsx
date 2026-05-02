import { type Project } from "@/types";
import { ProjectCard } from "./ProjectCard";

interface ProjectsGalleryProps {
    Projects?: Project[];
    onOpenProject?: (project: Project) => void;
}

export default function ProjectsGallery({Projects, onOpenProject}: ProjectsGalleryProps) {
    return (
        <div className="bg-linear-to-t from-primary from-80% to-primary-foreground to-100% grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 md:gap-x-4 md:gap-y-8 px-6 md:px-12 lg:px-20 pb-20">
            {Projects?.map(project => (
                <ProjectCard key={project.id} project={project} onOpen={() => onOpenProject?.(project)} />
            ))}
        </div>
    );
}