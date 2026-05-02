import Background from "@/components/Background";
import { FormCadastro } from "@/components/FormCadastro"; 
import { useNavigate } from "react-router-dom";
import { Button } from '@/components/ui/button'

function SignupPage() {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col justify-center gap-8 items-center min-h-svh bg-primary-foreground">
      <Background/>
      <h1 className="text-3xl font-bold text-center">Cadastre-se</h1>
      <FormCadastro />
      <span className="flex flex-col justify-center"> 
        <p className="text-gray-600 text-sm text-center">Já tem Conta?</p>
        <Button 
          className="cursor-pointer text-sm" 
          variant="link" 
          onClick={()=>navigate("/login")}>Entre</Button>
      </span>
    </div>
  );
}

export default SignupPage;