
import { useState } from "react"; 
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea"; 

export function UserCard() {
  const { user } = useAuth(); 
  
  const [isEditing, setIsEditing] = useState(false); 
  const [bio, setBio] = useState(user?.bio); 

  return (
    <Card className="w-full rounded-none">
      <CardContent className="flex items-center gap-6 p-6">
        
        <Avatar className="h-24 w-24">
          <AvatarImage src={user?.avatarUrl} alt={user?.name} />
          <AvatarFallback>{(user?.name || "").charAt(0)}</AvatarFallback>
        </Avatar>

        <div className="grow space-y-2">
          <h1 className="text-3xl font-bold">{user?.name}</h1>
          <p className="text-muted-foreground">{user?.email}</p>
          <p>{user?.bio}</p>

          {isEditing ? (
            <Textarea
              placeholder="Escreva um pouco sobre você..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="min-h-20"
            />
          ) : (
            <p className="pt-2 text-sm text-muted-foreground">
              {bio || "Clique em 'Editar Bio' para adicionar uma bio."}
            </p>
          )}
        </div>

        <div className="ml-auto flex flex-col gap-2">
          {isEditing ? (
            <Button onClick={() => setIsEditing(false)}>
              Salvar
            </Button>
          ) : (
            <Button variant="outline" onClick={() => setIsEditing(true)}>
              Editar Bio
            </Button>
          )}
        </div>

      </CardContent>
    </Card>
  );
}