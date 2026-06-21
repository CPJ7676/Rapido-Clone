import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import HeaderRider from '../components/Header/HeaderRider';
import axios from 'axios';
import { UserDataContext } from '../context/UserContext';
import coverCustomer from '../assets/cover-customer.png';

const UserSignup = () => {
  const { user,setUser } = useContext(UserDataContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onSubmit' });

  const password = watch('password');

  const signup = async (data) => {
    try {
      const newUser = {
        fullname: {
          firstname: data.firstName,
          lastname: data.lastName,
        },
        email: data.email,
        password: data.password,
      };

      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/signup`,
        newUser
      );

      if (response.status === 200) {
        setUser(response.data.user);
        localStorage.setItem('token', response.data.token);
        navigate('/userhome');
      } else {
        alert('Signup failed. Please try again.');
      }
    } catch (err) {
      console.error(err);
      alert('Signup failed. Please try again.');
    }
  };

  return (
    <>
      <HeaderRider />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black pt-20 pb-10">
        <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 overflow-hidden">
          {/* Image Section */}
          <div className="w-full md:w-1/2">
            <img 
              src={coverCustomer} 
              alt="Quick-Ride Customer" 
              className="object-cover w-full h-full"
            />
          </div>

          {/* Form Section */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
              <p className="text-gray-600 mt-1">
                Get started with your free account
              </p>
            </div>

            {/* ✅ no need for e.preventDefault() because handleSubmit handles it */}
            <form onSubmit={handleSubmit(signup)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  placeholder="abc"
                  {...register('firstName', { required: 'First name is required' })}
                  error={errors.firstName?.message}
                />
                <Input
                  label="Last Name"
                  placeholder="xyz"
                  {...register('lastName', { required: 'Last name is required' })}
                  error={errors.lastName?.message}
                />
              </div>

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
              />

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
              />

              <Input
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (value) =>
                    value === password || 'Passwords do not match',
                })}
                error={errors.confirmPassword?.message}
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-black text-white hover:bg-gray-800"
              >
                {isSubmitting ? 'Creating account...' : 'Sign Up'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-black font-medium hover:underline">Log in</Link>
              <div className="mt-2">
                Want to drive instead?{' '}
                <Link to="/captain-signup" className="text-black font-medium hover:underline">Sign up as Captain</Link>
                {' '}or{' '}
                <Link to="/captain-login" className="text-black font-medium hover:underline">Captain Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserSignup;
