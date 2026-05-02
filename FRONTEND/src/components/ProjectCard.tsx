import { type Project } from "@/types";
import { Card, CardContent, CardFooter} from "./ui/card";
import { Badge } from '@/components/ui/badge'


interface ProjectCardProps {
    project: Project;
    onOpen?: (project: Project) => void;
}


export function ProjectCard({project, onOpen}: ProjectCardProps) {
  return (
    <Card 
      className="p-0 group overflow-hidden border-0 transition-all duration-300 hover:-translate-y-1 z-1 cursor-pointer"
      onClick={() => onOpen?.(project)}
    >
      <CardContent className="px-5 pt-5">
        <div className="aspect-4/3 rounded-lg overflow-hidden bg-muted">
          <img
            src={project.cover}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <div className="pt-5">
          <h3 className="font-semibold text-foreground text-lg mb-1 line-clamp-2">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            {`${project.author.name}`}
          </p>
          
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.slice(0, 3).map((tag, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="text-xs bg-primary/10 text-primary hover:bg-primary/20"
              >
                {tag}
              </Badge>
            ))}
            {project.tags.length > 3 && (
              <Badge 
                variant="secondary" 
                className="text-xs bg-muted text-muted-foreground"
              >
                +{project.tags.length - 3}
              </Badge>
            )}
          </div>
          
        </div>
      </CardContent>
      <CardFooter>
        <span className="pb-6 text-xs text-muted-foreground">Publicado em {new Date(project.createdAt).toLocaleDateString()}</span>
      </CardFooter>
    </Card>
  );
}