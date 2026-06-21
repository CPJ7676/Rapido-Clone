import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../Logo';
import ProfilePicLogo from './ProfilePicLogo';

function HeaderCaptain() {

  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const authStatus = !!localStorage.getItem('captaintoken');

  const navItems = [
    { name: 'Home', slug: "/captain-home", active: authStatus },
    { name: "My Rides", slug: "/captain-rides", active: authStatus },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-gray-200/70 shadow-sm">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo className="h-10 w-auto" route1={"/captain-home"} />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => item.active && (
              <button
                key={item.name}
                onClick={() => navigate(item.slug)}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Auth Links */}
          <div className="hidden md:flex items-center gap-3">
            {authStatus ? (
              <>
                <div onClick={() => navigate('/captain-profile')} className="cursor-pointer">
                  <ProfilePicLogo size="md" />
                </div>
                <button 
                  onClick={() => navigate('/captain-logout')}
                  className="px-4 py-2 rounded-xl bg-black text-white text-sm font-semibold hover:bg-gray-900 active:bg-gray-800 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => navigate('/captain-login')}
                  className="px-3 py-2 text-sm font-semibold text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Login
                </button>
                <button 
                  onClick={() => navigate('/captain-signup')}
                  className="px-4 py-2 rounded-xl bg-black text-white text-sm font-semibold hover:bg-gray-900 active:bg-gray-800 transition-colors"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Hamburger Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 hover:text-gray-900 focus:outline-none">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur border-t border-gray-200">
          <nav className="flex flex-col items-stretch px-5 py-4 gap-2 max-w-6xl mx-auto">
            {navItems.map((item) => item.active && (
              <button
                key={item.name}
                onClick={() => {
                  navigate(item.slug);
                  setIsMenuOpen(false);
                }}
                className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-gray-800 hover:bg-gray-100 transition-colors"
              >
                {item.name}
              </button>
            ))}
            <div className="flex flex-col gap-3 pt-2 border-t border-gray-200 mt-2">
              {authStatus ? (
                <>
                  <button
                    onClick={() => {navigate('/captain-profile'); setIsMenuOpen(false);}}
                    className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-gray-800 hover:bg-gray-100 transition-colors"
                  >
                    Profile
                  </button>
                  <button 
                    onClick={() => {navigate('/captain-logout'); setIsMenuOpen(false);}}
                    className="w-full px-3 py-3 rounded-xl bg-black text-white text-base font-semibold hover:bg-gray-900 active:bg-gray-800 transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => {navigate('/captain-login'); setIsMenuOpen(false);}}
                    className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-gray-800 hover:bg-gray-100 transition-colors"
                  >
                    Login
                  </button>
                  <button 
                    onClick={() => {navigate('/captain-signup'); setIsMenuOpen(false);}}
                    className="w-full px-3 py-3 rounded-xl bg-black text-white text-base font-semibold hover:bg-gray-900 active:bg-gray-800 transition-colors"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default HeaderCaptain;