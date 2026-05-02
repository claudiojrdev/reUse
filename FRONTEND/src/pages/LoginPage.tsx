
import Background from "@/components/Background";
import { FormLogin } from "@/components/FormLogin";
import { useNavigate } from "react-router-dom";
import { Button } from '@/components/ui/button'

function LoginPage() {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col justify-center gap-8 items-center min-h-svh bg-primary-foreground">
      <Background/>
      <h1 className="text-3xl font-bold text-center">Faça Login</h1>
      <FormLogin />
      <span className="flex flex-col justify-center">
        <p className="text-gray-600 text-sm text-center">Ainda não tem conta?</p>
        <Button
          className="cursor-pointer text-sm"
          variant="link"
          onClick={()=>navigate("/signup")}>Cadastre-se</Button>
      </span>  
    </div>
  );
}

export default LoginPage;