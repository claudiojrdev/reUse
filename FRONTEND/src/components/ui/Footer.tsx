import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-100 text-gray-800 p-8 md:p-12 w-full mt-auto">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 pb-8 md:pb-12 border-b border-gray-300">

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-3xl font-extrabold text-[#2F9B89] mb-2">ReUse</h3>
            <p className="text-sm italic opacity-90">Novas vidas para antigos objetos.</p>
            <div className="mt-4">
              <div className="bg-[#2F9B89] text-white text-xs font-semibold px-3 py-1 rounded-full inline-flex items-center">
                ♻️ Projeto Sustentável
              </div>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-bold text-lg mb-4">Explorar</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:underline text-base transition-colors duration-200">Início</Link></li>
              <li><Link to="/projects" className="hover:underline text-base transition-colors duration-200">Projetos</Link></li>
              <li><Link to="/categories" className="hover:underline text-base transition-colors duration-200">Categorias</Link></li>
              <li><Link to="/user" className="hover:underline text-base transition-colors duration-200">Meu Perfil</Link></li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-bold text-lg mb-4">Sobre Nós</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:underline text-base transition-colors duration-200">Quem Somos</Link></li>
              <li><Link to="/contact" className="hover:underline text-base transition-colors duration-200">Contato</Link></li>
              <li><Link to="/faq" className="hover:underline text-base transition-colors duration-200">FAQ</Link></li>
              <li><Link to="/collaborate" className="hover:underline text-base transition-colors duration-200">Colabore</Link></li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-bold text-lg mb-4">Informações Legais</h4>
            <ul className="space-y-3 mb-6">
              <li><Link to="/terms" className="hover:underline text-base transition-colors duration-200">Termos de Uso</Link></li>
              <li><Link to="/privacy" className="hover:underline text-base transition-colors duration-200">Política de Privacidade</Link></li>
            </ul>
            
            <h4 className="font-bold text-lg mb-4">Siga-nos</h4>
            <div className="flex justify-center md:justify-start space-x-4 mt-4">
              
              <div className="relative group">
                <a href="#" target="_blank" rel="noopener noreferrer" 
                   className="
                     flex items-center justify-center w-12 h-12 rounded-full 
                     bg-white text-gray-700 shadow-md 
                     transition-all duration-300 ease-in-out 
                     group-hover:bg-gradient-to-br group-hover:from-blue-700 group-hover:to-blue-900 group-hover:text-white
                   ">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <span className="tooltip">facebook</span>
              </div>

              <div className="relative group">
                <a href="#" target="_blank" rel="noopener noreferrer" 
                   className="
                     flex items-center justify-center w-12 h-12 rounded-full 
                     bg-white text-gray-700 shadow-md 
                     transition-all duration-300 ease-in-out 
                     group-hover:bg-gradient-to-br group-hover:from-gray-900 group-hover:to-black group-hover:text-white
                   ">
                  <i className="fab fa-x-twitter"></i>
                </a>
                <span className="tooltip">X (twitter)</span>
              </div>

              <div className="relative group">
                <a href="#" target="_blank" rel="noopener noreferrer" 
                   className="
                     flex items-center justify-center w-12 h-12 rounded-full 
                     bg-white text-gray-700 shadow-md 
                     transition-all duration-300 ease-in-out 
                     group-hover:bg-gradient-to-tr group-hover:from-yellow-400 group-hover:via-pink-500 group-hover:to-purple-600 group-hover:text-white
                   ">
                  <i className="fab fa-instagram"></i>
                </a>
                <span className="tooltip">Instagram</span>
              </div>

              <div className="relative group">
                <a href="#" target="_blank" rel="noopener noreferrer" 
                   className="
                     flex items-center justify-center w-12 h-12 rounded-full 
                     bg-white text-gray-700 shadow-md 
                     transition-all duration-300 ease-in-out 
                     group-hover:bg-gradient-to-br group-hover:from-red-500 group-hover:to-red-700 group-hover:text-white
                   ">
                  <i className="fab fa-youtube"></i>
                </a>
                <span className="tooltip">YouTube</span>
              </div>

            </div>
          </div>

        </div>

        <div className="pt-6 text-center text-sm text-gray-600">
          <p>&copy; {currentYear} ReUse. Desenvolvido com paixão e sustentabilidade.</p>
        </div>
      </div>
    </footer>
  );
}