import { Button } from "@/components/ui/button";
import { User, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";


export default function NavBar () {
  const { user, logout } = useAuth();
  const navigate = useNavigate()
  const handleLogout = () => {
    logout();     
    navigate("/");
  };
    return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-sm shadow-md border-b border-muted">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        <Link to="/" className="text-2xl font-bold text-primary-foreground hover:opacity-90 transition-opacity">
          ReUse
        </Link>
        
        <div className="flex items-center gap-2 md:gap-4">       
          {user ? (
            <>
              <Link to="/user" className="cursor-pointer">
                <Button
                  variant="link"
                  size="sm"
                  className="text-primary-foreground gap-2 cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{user.name}</span> 
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleLogout}>
                <LogOut/>
                Sair
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 sm:inline cursor-pointer"
                onClick={()=>navigate("/login")}>
                Entrar
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={()=>navigate("/signup")}
                className="gap-2 bg-dark-primary text-dark-primary-foreground hover:bg-dark-primary/80 cursor-pointer sm:inline">
                Cadastre-se
              </Button>
            </>
          )
        }
        </div>
      </div>
    </nav>
  );
}