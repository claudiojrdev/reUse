import {type SocialStats} from "@/types";
import { HeartOff, Heart, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

interface SocialStatsProps {
    socialStats: SocialStats | undefined;
    isLiked: boolean;
    onLike: ()=>void;
}

export default function SocialStats ({ socialStats, isLiked, onLike }: SocialStatsProps) {
    return (
        <>
            <div className="flex items-center gap-4 text-sm text-muted-foreground" >
                <Button 
                    variant="outline"
                    onClick={onLike}
                    className={`flex items-center gap-1.5 cursor-pointer ${isLiked ? "text-white bg-red-400 hover:text-red-600  hover:bg-red-400/20" : " hover:text-red-600  hover:bg-red-400/20"}`}>
                    {isLiked ? (
                        <>
                            <HeartOff
                                className="w-4 h-4"/>
                            <span>{socialStats?.likes}</span>
                        </>
                    ): (
                        <>
                            <Heart 
                                className="w-4 h-4"/>
                            <span>{socialStats?.likes}</span>
                        </>
                    )}
                </Button>
                <Button variant="outline" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{socialStats?.comments.length}</span>
                </Button>
            </div>
        </>
    )
}