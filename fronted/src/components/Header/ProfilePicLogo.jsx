import { Link } from 'react-router-dom';

const ProfilePicLogo = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-12 w-12 text-lg',
    xl: 'h-16 w-16 text-xl'
  };

  const profileImage = 'https://source.unsplash.com/random/300x300/?portrait';

  return (
    <Link 
      to="/profile" 
      className={`inline-block rounded-full overflow-hidden shadow-sm border-2 border-white hover:border-blue-100 transition-all duration-200 ${sizeClasses[size]} ${className}`}
    >
      <img 
        src={profileImage} 
        alt="User profile"
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png';
        }}
      />
    </Link>
  );
};

export default ProfilePicLogo;