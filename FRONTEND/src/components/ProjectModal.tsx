import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { type Project } from "@/types";
import CommentCard from "./CommentCard";
import SocialStats from "./SocialStats";
import { Separator } from "@/components/ui/separator";
import { Button } from "./ui/button";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Send, Check } from "lucide-react";
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Avatar } from "@/components/ui/avatar";
import { AvatarImage } from "@radix-ui/react-avatar";
import { useNavigate } from "react-router-dom"
import { Badge } from "./ui/badge";

interface ProjectModalProps {
    project: Project;
    isOpen: boolean;
    onClose: () => void;
}

export function ProjectModal({ isOpen, project, onClose }: ProjectModalProps) {
    const navigate = useNavigate()
    const [currentStep,setCurrentStep] = useState<number>(-1)
    const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
    const [likedSteps, setLikedSteps] = useState<Set<number>>(new Set());


    const steps = project.projectSteps

    const isOverview = currentStep === -1
    const isLastStep = currentStep === steps.length -1
    const step = !isOverview ? steps[currentStep] : null
    const isCurrentStepCompleted = !isOverview && completedSteps.has(currentStep)
    const isCurrentStepLiked = likedSteps.has(currentStep)

    const handleNext = () => {
        if (!isLastStep) 
            setCurrentStep(prev => prev + 1)
    }

    const handleBack = () => {
        if (isOverview) {
            onClose()
        } else {
            setCurrentStep(prev => prev - 1)
        }
    }

    const toggleStepCompletion = () => {
        if (isOverview) return;
        
        setCompletedSteps(prev => {
        const newSet = new Set(prev);
        if (newSet.has(currentStep)) {
            newSet.delete(currentStep);
        } else {
            newSet.add(currentStep);
        }
        return newSet;
        });
    };

    const toggleStepLiked = () => {        
        setLikedSteps(prev => {
        const newSet = new Set(prev);
        if (newSet.has(currentStep)) {
            newSet.delete(currentStep);
        } else {
            newSet.add(currentStep);
        }
        return newSet;
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            {isOverview ? (
                <>
                    <DialogHeader>
                        <DialogTitle>{project.title}</DialogTitle>
                        <DialogDescription>{project.content}</DialogDescription>
                    </DialogHeader>
                </>
            ):(
                <>
                    <DialogHeader>
                        <DialogTitle>{step!.title}</DialogTitle>
                        <DialogDescription>{step!.content}</DialogDescription>
                    </DialogHeader>
                </>
            )}

            <DialogContent className="min-w-7xl min-h-[90vh] p-10 gap-0 overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0 h-full">

                {/* OVERVIEW */}
                {isOverview ? (
                    <>
                            {/* LADO ESQUERDO IMAGEM */}
                            <Carousel >
                                <CarouselContent>
                                    <CarouselItem 
                                        key={0}
                                        className="bg-muted flex items-center justify-center md:max-h-[70vh] lg:min-h-[70vh] py-5 rounded-lg">
                                        <img 
                                            src={project.cover}
                                             alt={project.title}
                                            className="aspect-4/3 bg-gray-200 object-cover rounded-lg w-full mb-4"/>
                                    </CarouselItem>
                                    {project.photosUrls.map((photoUrl,index) => (
                                        <CarouselItem 
                                            key={index+1}
                                            className="bg-muted flex items-center justify-center md:max-h-[70vh] lg:min-h-[70vh] py-5 rounded-lg">
                                            <img 
                                                src={photoUrl} 
                                                alt={photoUrl}
                                                className="bg-muted flex items-center justify-center md:max-h-[70vh] py-5 rounded-lg"/>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                            </Carousel>


                            {/* LADO DIREITO */}
                            <div className="flex flex-col max-h-[70vh] px-10 pt-3">
                                <div className="bg-background border-b pb-3">
                                    <h2 className="text-xl font-bold">{project?.title}</h2>
                                    <span className="text-xs text-muted-foreground">{new Date(project.createdAt).toLocaleDateString()}</span>
                                </div>
                                {/* DESCRIÇÃO E TAGS */}
                                <ScrollArea className="min-h-[80%] max-h-[80%] pt-3">
                                    <div className="space-y-6">
                                        {/* AVATAR */}
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage 
                                                    src={project?.author.avatarUrl}
                                                    alt={project?.author.name}
                                                    onClick={()=>navigate(`/perfil/${project?.author.id}`)}
                                                    className="object-cover cursor-pointer"/>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-semibold">Criado por</span>
                                                <span className="text-sm">{project?.author.name}</span>
                                            </div>
                                        </div>
                                        {/* DESCRICAO */}
                                        <p className="text-foreground leading-relaxed">{project.content}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map((tag, index) => (
                                            <Badge 
                                                key={index} 
                                                variant="secondary" 
                                                className="bg-primary/10 text-primary hover:bg-primary/20 gap-1.5"
                                            >{tag}
                                            </Badge>
                                            ))}
                                        </div>
                                        <Separator/>
                                        {/* SOCIAL STATS */}
                                        <div className="flex items-center">
                                            <SocialStats isLiked={isCurrentStepLiked} onLike={()=>toggleStepLiked()} socialStats={project?.socialStats} />
                                        </div>
                                        <Separator/>
                                                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Comentários</h3>
                                                <div className="flex flex-col gap-3 mb-8">
                                                    {project.socialStats.comments.map((comment) => <CommentCard comment={comment}/>)}
                                                </div>
                                    </div>
                                </ScrollArea>
                                <form className="bg-background pt-6 border-t">
                                    <div className="flex gap-2">
                                        <Input
                                        type="text"
                                        placeholder="Adicione um comentário..."
                                        className="flex-1"
                                        />
                                        <Button
                                        type="submit"
                                        size="icon"
                                        className="bg-primary hover:bg-primary-dark"
                                        >
                                        <Send className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </form>
                            </div>
                    </>
                    /* PAGINA DE STEP */
                    ): (
                    <>
                            <div >
                                <Carousel >
                                    <CarouselContent>
                                        <CarouselItem 
                                            key={0}
                                            className="bg-muted flex items-center justify-center md:max-h-[70vh] lg:min-h-[70vh] py-5 rounded-lg">
                                            <img 
                                                src={step!.cover}
                                                alt={step!.title}
                                                className="aspect-4/3 bg-gray-200 object-cover rounded-lg w-full mb-4"/>
                                        </CarouselItem>
                                        {step?.photosUrls.map((photoUrl,index) => (
                                            <CarouselItem 
                                                key={index+1}
                                                className="bg-muted flex items-center justify-center md:max-h-[70vh] lg:min-h-[70vh] py-5 rounded-lg">
                                                <img 
                                                    src={photoUrl} 
                                                    alt={photoUrl}
                                                    className="bg-muted flex items-center justify-center md:max-h-[70vh] py-5 rounded-lg"/>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>
                                </Carousel>
                            </div>
                            {/* LADO DIREITO */}
                            <div className="flex flex-col max-h-[70vh] px-10 pt-3">
                                <div className="bg-background border-b pb-3">
                                    <Button 
                                        className="text-xm font-semibold text-primary cursor-pointer p-0" 
                                        variant="link"
                                        onClick={()=>setCurrentStep(-1)}>{project.title}</Button>
                                    <h2 className="text-xl font-bold">Passo {currentStep+1} - {step!.title}</h2>
                                    <span className="text-xs text-muted-foreground">{new Date(project.createdAt).toLocaleDateString()}</span>
                                </div>
                                {/* DESCRICAO E TAGS*/}
                                <ScrollArea className="min-h-[65%] max-h-[65%] pt-3">
                                    <div className="space-y-5">
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage 
                                                    src={project?.author.avatarUrl}
                                                    alt={project?.author.name}
                                                    onClick={()=>navigate(`/perfil/${project?.author.id}`)}
                                                    className="object-cover cursor-pointer"/>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-semibold">Criado por</span>
                                                <span className="text-sm">{project?.author.name}</span>
                                            </div>
                                        </div>
                                        <p className="text-foreground leading-relaxed">{step!.content}</p>
                                        <Separator/>
                                        {/* SOCIAL STATS */}
                                        <div className="flex items-center">
                                            <SocialStats isLiked={isCurrentStepLiked} onLike={()=>toggleStepLiked()} socialStats={step!.socialStats} />
                                        </div>
                                        <Separator/>
                                        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Comentários</h3>
                                        <div className="flex flex-col gap-3 mb-8">
                                            {step!.socialStats.comments.map((comment) => <CommentCard comment={comment}/>)}
                                        </div>
                                    </div>
                                </ScrollArea>
                                <form className="bg-background pt-6 border-t">
                                    <div className="flex gap-2">
                                        <Input
                                        type="text"
                                        placeholder="Adicione um comentário..."
                                        className="flex-1"
                                        />
                                        <Button
                                        type="submit"
                                        size="icon"
                                        className="bg-primary hover:bg-primary-dark"
                                        >
                                        <Send className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </form>
                            </div>
                    </>
                    )}
                    <div className="col-span-2 bg-background border-t max-w-full px-10 pt-6">
                        {isOverview ? (
                                <>
                                    <Button 
                                        className="w-full cursor-pointer"
                                        onClick={handleNext}
                                        >Iniciar Projeto</Button>
                                </>
                            ): (
                                <>
                                    <Progress value={(currentStep+1)*(100/steps!.length)} className="my-4"/>
                                    <div className="grid grid-cols-4 gap-4">
                                        <Button
                                            variant="outline"
                                            className="cursor-pointer h-full"
                                            onClick={()=>handleBack()}>
                                            <ArrowLeft className="h-5 w-5"/>Anterior
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="cursor-pointer h-full"
                                            onClick={()=>handleNext()}>
                                            Próximo<ArrowRight className="h-5 w-5"/>
                                        </Button>
                                        <Button 
                                            variant= {isCurrentStepCompleted ? "secondary" : "outline"}
                                            className= {`col-span-2 cursor-pointer ${isCurrentStepCompleted ? "bg-green-600/30 text-green-800 hover:bg-green-600/20" : "hover:bg-green-600/30 hover:text-green-800"}`}
                                            size="lg"
                                            onClick={toggleStepCompletion}
                                        >
                                        <div className="flex flex-row items-center gap-2">
                                            <Check className={`h-5 w-5`} />
                                            <span>{isCurrentStepCompleted ? 'Etapa concluída' : 'Marcar como concluído'}</span>
                                            <span>{currentStep+1}/{steps.length}</span>
                                        </div>
                                    </Button>
                                    </div>
                                </>
                        )}
                    </div>
                </div>
                    
            </DialogContent>
        </Dialog>
    )
}