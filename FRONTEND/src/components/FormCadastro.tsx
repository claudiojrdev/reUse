
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth} from "@/contexts/AuthContext";
import { type User } from '@/types';
import { Button } from "@/components/ui/button";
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

export function FormCadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleCadastro = () => {
    console.log("Tentativa de Cadastro com:");
    console.log("Nome:", nome);
    console.log("Email:", email);
//mandar pro back dps


    const dadosDoUsuario: User = {
      id: 999,
      name: nome,  
      email: email,
      password : senha,
      avatarUrl:"https://plus.unsplash.com/premium_photo-1681987448179-4a93b7975018?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      projects: [],
    };

    login(dadosDoUsuario);

    navigate("/");
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Criar Conta</CardTitle>
        <CardDescription>
          Insira seus dados para começar.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="nome">Nome</Label>
          <Input 
            id="nome" 
            placeholder="Como podemos te chamar?" 
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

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
        <Button className="w-full" onClick={handleCadastro}>
          Criar conta
        </Button>
      </CardFooter>
    </Card>
  );
}