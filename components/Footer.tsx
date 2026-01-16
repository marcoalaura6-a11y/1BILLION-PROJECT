
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo.tsx';

const Footer: React.FC = () => {
  const addressQuery = encodeURIComponent("i3 Building, Cebu IT Park, Cebu City, Philippines");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;

  return (
    <footer className="bg-slate-950 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-3 text-white mb-6">
              <Logo className="w-9 h-9" color="#3b82f6" />
              <span className="text-xl font-bold tracking-tight">
                GACUS <span className="font-light">SECURITY SOLUTIONS</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Bridging the gap between legal compliance, physical security, and digital resilience.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors">Physical Protection</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Cybersecurity Operations</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Risk Assessment</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Legal Consulting</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Connect</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <a 
                  href={mapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors"
                >
                  Suite 1724, i3 Bldg, Cebu IT Park, Cebu City, Philippines
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <div className="flex flex-wrap gap-1">
                  <a href="tel:09914507182" className="hover:text-white transition-colors">0991-450-7182</a>
                  <span>/</span>
                  <a href="tel:09363406610" className="hover:text-white transition-colors">0936-340-6610</a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <a href="mailto:gacuslaw2022@gmail.com" className="hover:text-white transition-colors">
                  gacuslaw2022@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-900 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Gacus Security Solutions. All Rights Reserved. Professional. Ethical. Secure.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
