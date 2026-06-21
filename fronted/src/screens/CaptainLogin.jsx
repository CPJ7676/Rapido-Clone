import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CaptainDataContext } from '../context/CaptainContext';
import Input from '../components/Input';
import Button from '../components/Button';
import HeaderCaptain from '../components/Header/HeaderCaptain';
import coverCaptain from '../assets/cover-captain.png';

const CaptainLogin = () => {
  const navigate = useNavigate();
  const { setCaptain } = useContext(CaptainDataContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const login = async (formData) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captains/login`,
        {
          email: formData.email,
          password: formData.password,
        }
      );

      if (response.status === 200) {
        const { captain, token } = response.data;
        setCaptain(captain);
        localStorage.setItem('captaintoken', token);
        navigate('/captain-home');
      }
    } catch (err) {
      console.error('Captain login failed:', err.response?.data || err.message);
      alert('Invalid email or password');
    }
  };

  return (
    <>
      <HeaderCaptain />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black pt-20 pb-10">
        <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden">
          {/* Image Section */}
          <div className="w-full md:w-1/2">
            <img 
              src={coverCaptain} 
              alt="Rapido Captain" 
              className="object-cover w-full h-full"
            />
          </div>

          {/* Form Section */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-gray-900">Welcome Back, Captain!</h2>
              <p className="text-gray-600 mt-2">Ready to hit the road?</p>
            </div>

            <form onSubmit={handleSubmit(login)} className="space-y-6">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <i className="ri-mail-line text-gray-400"></i>
                </span>
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  error={errors.email?.message}
                  className="pl-10 bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-black focus:border-black block w-full p-2.5"
                />
              </div>

              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <i className="ri-lock-password-line text-gray-400"></i>
                </span>
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                  error={errors.password?.message}
                  className="pl-10 bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-black focus:border-black block w-full p-2.5"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-black text-white font-bold rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-300 transition-all duration-300 ease-in-out"
              >
                {isSubmitting ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-500">
              <p className="mt-8">
                Don&apos;t have an account?{' '}
                <Link to="/captain-signup" className="font-semibold text-black hover:underline">Sign Up</Link>
              </p>
              <p className="mt-2">
                Are you a rider?{' '}
                <Link to="/login" className="font-semibold text-black hover:underline">Rider Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaptainLogin;
