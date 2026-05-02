import { Input } from "@/components/ui/input";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
    
    
export default function HeroSearch() {
    const navigate = useNavigate(); 
    const [searchQuery, setSearchQuery] = useState("");
    
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()){
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
        }
    };

    return (
        <div className="w-full max-w-md mx-auto pt-30 pb-30">
            <h1 className="text-primary text-5xl lg:text-6xl text-center font-bold mb-12 mt-20">O que você vai <span className="text-bright-primary">reciclar</span> hoje?</h1>
            <form 
                onSubmit={handleSearch} 
                className="relative flex flex-row gap-3 mb-4">
                <Input
                    type="text"
                    placeholder="Pesquisar..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="px-4 py-2 text-md border-primary rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <Button 
                    type="submit"
                    className="cursor-pointer">
                    <Search />Pesquisar
                </Button>
            </form>
                
            <Button
                 type="button"
                variant="link"
                onClick={() => navigate("/descarte")}   
                className="flex items-center text-slate-700 text-center max-w-md mx-auto cursor-pointer text-sm"
            >
                Descarte Adequado
             </Button>
        </div>
    );
}