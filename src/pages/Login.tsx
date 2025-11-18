import { useState } from "react";
import { LoginForm } from "@/components/LoginForm";
import { useToast } from "@/hooks/use-toast";
import cmasLogo from "@/assets/logo-cmas.png";
import cmasLetras from "@/assets/logo-letras.png";

const Login = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    
    try {
      // TODO: Implement actual authentication logic here
      console.log("Login attempt:", { email });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Inicio de sesión exitoso",
        description: "Bienvenido al sistema CMAS",
      });
      
      // TODO: Navigate to dashboard after successful login
    } catch (error) {
      toast({
        title: "Error al iniciar sesión",
        description: "Por favor verifica tus credenciales",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    toast({
      title: "Recuperación de contraseña",
      description: "Funcionalidad próximamente disponible",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-4 mb-8">
          <img
            src={cmasLogo}
            alt="CMAS Logo"
            className="w-20 h-auto object-contain"
          />
          <img
            src={cmasLetras}
            alt="CMAS Letras"
            className="w-48 h-auto object-contain"
          />
        </div>


        <div className="bg-card rounded-2xl shadow-lg p-8 border border-border">
          <LoginForm
            onSubmit={handleLogin}
            onForgotPassword={handleForgotPassword}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
