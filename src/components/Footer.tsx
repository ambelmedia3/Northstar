import { Link } from 'react-router-dom';
import { HardHat, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a192f] text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <HardHat className="h-8 w-8 text-[#d4af37]" />
              <span className="font-bold text-xl text-white tracking-tight">Northstar</span>
            </Link>
            <p className="text-sm max-w-md mb-6">
              Senior Construction Engineer specializing in project management, structural supervision, and high-quality delivery. Building tomorrow with precision and excellence.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-[#d4af37] transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-[#d4af37] transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#d4af37] transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-[#d4af37] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#d4af37] shrink-0" />
                <span>Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#d4af37] shrink-0" />
                <span>+251 911 234 567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#d4af37] shrink-0" />
                <span>contact@northstar.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Northstar Engineering Services. All rights reserved.</p>
          <Link to="/admin" className="text-slate-500 hover:text-white transition-colors">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
}
