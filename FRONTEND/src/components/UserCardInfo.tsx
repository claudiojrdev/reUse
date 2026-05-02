import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { type User } from "@/types"

interface UserCardInfoProps {
    user: User;
    onClick?: () => void;
}

export default function UserCardInfo ({ user, onClick }: UserCardInfoProps) {
  return (
    <Card 
      className="p-6 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary/50"
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage 
            src={user.avatarUrl}
            alt={user.name}
            className="h-16 w-16 object-cover"/>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-foreground truncate">{user.name}</h3>
          <p className="text-sm text-muted-foreground mb-2">{user.username}</p>
          <p className="text-sm text-foreground/80 line-clamp-2 mb-3">{user.bio}</p>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <span>{user.followers} seguidores</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

