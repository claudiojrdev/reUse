import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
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
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, X } from 'lucide-react';

import { type Project, type ProjectStep, type SocialStats, type User } from '@/types';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}
type StepFormState = Pick<ProjectStep, 'title' | 'cover' | 'photosUrls' |'content' >;

export function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
  const { user } = useAuth(); 
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [tags, setTags] = useState('');

  const [steps, setSteps] = useState<StepFormState[]>([]);

  const handleAddStep = () => {
    if (steps.length < 8) {
      setSteps([...steps, { title: '', cover: '', photosUrls: [], content: '' }]);
    }
  };
  const handleRemoveStep = (index: number) => {
    setSteps(steps.filter((_, i) => i !== index));
  };

  const handleStepChange = (index: number, field: keyof StepFormState, value: string) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setSteps(newSteps);
  };

  const handleCloseAndReset = () => {
    setTitle('');
    setContent('');
    setCoverUrl('');
    setTags('');
    setSteps([]);
    onClose();
  };

  const handleSubmit = () => {
    if (!user) return; 
    const emptySocialStats: SocialStats = { likes: 0, comments: [] };

    const newProjectSteps: ProjectStep[] = steps.map((step, index) => ({
      id: Date.now() + index,
      title: step.title,
      cover: step.cover,
      photosUrls: step.photosUrls,
      content: step.content,
      socialStats: emptySocialStats, 
    }));
    const newPost: Project = {
      id: Date.now(), 
      author: user as User, 
      title: title,
      content: content,
      cover: coverUrl,
      photosUrls: [],
      createdAt: new Date().toISOString(),
      tags: tags.split(',').map(tag => tag.trim()),
      socialStats: emptySocialStats,
      projectSteps: newProjectSteps,
    };
    // Depois a gente envia aqui pra api o que for criado

    handleCloseAndReset();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleCloseAndReset}>
      <DialogContent className="sm:max-w-3xl"> 
        <DialogHeader>
          <DialogTitle>Criar novo post</DialogTitle>
          <DialogDescription>
            Compartilhe seu novo projeto de reciclagem com a comunidade.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] pr-6">
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">Título</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" placeholder="Ex: Horta vertical com garrafas PET" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="coverUrl" className="text-right">URL da Capa</Label>
              <Input id="coverUrl" value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} className="col-span-3" placeholder="https://... (link da sua imagem de capa)" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="content" className="text-right">Descrição</Label>
              <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} className="col-span-3" placeholder="Descreva seu projeto..." />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="tags" className="text-right">Tags</Label>
              <Input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} className="col-span-3" placeholder="Ex: PET, Horta, DIY (separado por vírgula)" />
            </div>
          </div>

          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold mb-4">Passo a Passo (Máx. 8)</h3>
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="bg-muted p-4 rounded-lg space-y-2 relative">
                  <Label>Passo {index + 1}</Label>
                  <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => handleRemoveStep(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                  <Input
                    placeholder="Título do passo"
                    value={step.title}
                    onChange={(e) => handleStepChange(index, 'title', e.target.value)}
                  />
                  <Input
                    placeholder="URL da imagem do passo"
                    value={step.cover}
                    onChange={(e) => handleStepChange(index, 'cover', e.target.value)}
                  />
                  <Textarea
                    placeholder="Descrição do passo"
                    value={step.content}
                    onChange={(e) => handleStepChange(index, 'content', e.target.value)}
                  />
                </div>
              ))}
              
              {steps.length < 8 && (
                <Button variant="outline" onClick={handleAddStep} className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Passo
                </Button>
              )}
            </div>
          </div>
        </ScrollArea>
        
        <DialogFooter className="mt-6 pt-6 border-t">
          <Button variant="outline" onClick={handleCloseAndReset}>Cancelar</Button>
          <Button onClick={handleSubmit}>Publicar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}