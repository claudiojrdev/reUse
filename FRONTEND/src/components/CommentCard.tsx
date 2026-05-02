import { type Comment } from "@/types";
import { useNavigate } from "react-router-dom";
import { Avatar, AvatarImage } from '@/components/ui/avatar'

interface CommentCardProps {
    comment: Comment
}

export default function CommentCard ({comment}: CommentCardProps) {
    const navigate = useNavigate()

    return (
        <div key={comment.id} className="flex gap-3 bg-gray-50 w-full border p-3 rounded-lg">
            <Avatar className="w-12 h-12 bg-secondary">
                <AvatarImage
                    src={comment.author.avatarUrl}
                    alt={comment.author.name}
                    onClick={()=>navigate(`/perfil/${comment.author.id}`)}
                    className="object-cover cursor-pointer">
                </AvatarImage>
            </Avatar>
            <div className="flex-1">
                <div className="flex items-baseline gap-2">
                    <span className="font-semibold text-sm">{comment.author.name}</span>
                    <span className="text-xs text-muted-foreground">{new Date(comment.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-foreground mt-1">{comment.content}</p>
            </div>
        </div>
    )
}