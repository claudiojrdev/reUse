import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext"; 
import { useNavigate } from "react-router-dom";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { usersMock } from "@/data/UsersMock"
import { type User } from '@/types';
export function FormLogin() {

  const [email, setEmail] = useState(""); 
  const [senha, setSenha] = useState(""); 
  const [error, setError] = useState<string | null>(null);

  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleLogin = () => {
  
    setError(null);

    const userEncontrado = usersMock.find(
      (user) => user.email === email
    );

    if (!userEncontrado) {
      setError("Email não cadastrado. Verifique e tente novamente.");
      return; // Para a execução
    }

    if (userEncontrado.password === senha) {
      
      const { id, name, email,avatarUrl } = userEncontrado;
      
      login({ id, name, email, avatarUrl }); 
      navigate("/");

    } else {
      setError("Senha incorreta. Tente novamente.");
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Acesse sua conta para continuar.</CardDescription>
      </CardHeader>
            {error && (
        <div className="px-6 pb-4">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Erro na Autenticação</AlertTitle>
            <AlertDescription>
              {error}
            </AlertDescription>
          </Alert>
        </div>
      )}

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="seu@email.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="senha">Senha</Label>
          <Input 
            id="senha" 
            type="password" 
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>
      </CardContent>

      <CardFooter>
        <Button className="w-full" onClick={handleLogin}>
          Entrar
        </Button>
      </CardFooter>
    </Card>
  );
}