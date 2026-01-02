import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Clock } from 'lucide-react';
import { siteConfig, activities } from '../../data/mock';

const Footer = () => {
  return (
    <footer className="bg-[hsl(25,40%,15%)] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[hsl(340,65%,47%)] flex items-center justify-center">
                <span className="text-white font-bold text-lg">AF</span>
              </div>
              <div>
                <p className="font-semibold text-[hsl(150,45%,50%)] text-sm leading-tight">Associação Cultural</p>
                <p className="font-bold text-white text-lg leading-tight">Amendoeiras em Flor</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Fundada em 2012, dedicamo-nos à preservação e divulgação da rica cultura da nossa região.
            </p>
            <div className="flex gap-4">
              <a 
                href={siteConfig.socialLinks.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[hsl(340,65%,47%)] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href={siteConfig.socialLinks.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[hsl(340,65%,47%)] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Atividades */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[hsl(150,45%,50%)]">Atividades</h3>
            <ul className="space-y-3">
              {activities.slice(0, 6).map((activity) => (
                <li key={activity.id}>
                  <Link 
                    to={`/atividades/${activity.slug}`}
                    className="text-gray-300 hover:text-[hsl(150,45%,50%)] text-sm footer-link"
                  >
                    {activity.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[hsl(150,45%,50%)]">Links Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-[hsl(150,45%,50%)] text-sm footer-link">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/diario" className="text-gray-300 hover:text-[hsl(150,45%,50%)] text-sm footer-link">
                  Diário
                </Link>
              </li>
              <li>
                <Link to="/eventos" className="text-gray-300 hover:text-[hsl(150,45%,50%)] text-sm footer-link">
                  Eventos
                </Link>
              </li>
              <li>
                <Link to="/corpos-sociais" className="text-gray-300 hover:text-[hsl(150,45%,50%)] text-sm footer-link">
                  Corpos Sociais
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-gray-300 hover:text-[hsl(150,45%,50%)] text-sm footer-link">
                  Contacto
                </Link>
              </li>
              <li>
                <a 
                  href="https://docs.google.com/forms/d/e/1FAIpQLScOfVUrI955CTtpzn3fK52ZVy3HEWtHzuvR9XiOPbJVfsO9WQ/viewform" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[hsl(150,45%,50%)] text-sm footer-link"
                >
                  Torne-se Sócio
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[hsl(150,45%,50%)]">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[hsl(150,45%,50%)] shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[hsl(150,45%,50%)] shrink-0" />
                <div className="flex flex-col">
                  {siteConfig.whatsappNumbers.map((number, index) => (
                    <a 
                      key={index}
                      href={`tel:+351${number}`}
                      className="text-gray-300 text-sm hover:text-[hsl(150,45%,50%)] footer-link"
                    >
                      +351 {number}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[hsl(150,45%,50%)] shrink-0" />
                <a 
                  href={`mailto:${siteConfig.email}`}
                  className="text-gray-300 text-sm hover:text-[hsl(150,45%,50%)] footer-link"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} {siteConfig.fullName}. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm">
              Desenvolvido com dedicação à cultura portuguesa
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
