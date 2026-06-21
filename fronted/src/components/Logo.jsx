import { Link } from 'react-router-dom';
import rapidoLogo from '../assets/rapido.png';

function Logo({ className = '' ,route1}) {
  return (
    <Link 
      to={route1} 
      className={`flex items-center gap-2 hover:opacity-90 transition-opacity ${className}`}
    >
      <img 
        src={rapidoLogo}
        alt="Rapido Logo"
        className="h-8 w-auto object-contain sm:h-10"
      />
    </Link>
  );
};

export default Logo;