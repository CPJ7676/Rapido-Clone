import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import axios from 'axios';
import { CaptainDataContext } from '../context/CaptainContext';
import HeaderCaptain from '../components/Header/HeaderCaptain';
import coverCaptain from '../assets/cover-captain.png';

const CaptainSignup = () => {
  const { setCaptain } = useContext(CaptainDataContext);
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
      const newCaptain = {
        fullname: {
          firstname: data.firstName.trim(),
          lastname: data.lastName.trim(),
        },
        email: data.email.trim(),
        password: data.password,
        vehicle: {
          color: data.vehicleColor.trim(),
          numberPlate: data.vehiclePlate.trim().toUpperCase(),
          capacity: Number(data.vehicleCapacity),
          type: data.vehicleType,
        },
      };

      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captains/signup`,
        newCaptain
      );

      if (response.status === 200) {
        setCaptain(response.data.captain);
        localStorage.setItem('captaintoken', response.data.token);
        navigate('/captain-home');
      } else {
        alert('Signup failed. Please try again.');
      }
    } catch (err) {
      console.error(err);
      const apiErrors = err.response?.data?.errors;
      const apiMessage = err.response?.data?.message;
      if (Array.isArray(apiErrors) && apiErrors.length) {
        alert(apiErrors.map(e => e.msg).join('\n'));
      } else if (apiMessage) {
        alert(apiMessage);
      } else {
        alert('Signup failed. Please check your inputs and try again.');
      }
    }
  };

  return (
    <>
      <HeaderCaptain />
      <div className="min-h-screen flex items-center justify-center bg-gray-100 pt-20 pb-10">
        <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl w-full max-w-6xl mx-4 overflow-hidden">
          {/* Image Section */}
          <div className="w-full md:w-1/3">
            <img 
              src={coverCaptain} 
              alt="Quick-Ride Captain" 
              className="object-cover w-full h-full"
            />
          </div>

          {/* Form Section */}
          <div className="w-full md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-gray-900">Create Your Captain Account</h2>
              <p className="text-gray-600 mt-2">Join our team of professional drivers.</p>
            </div>

            <form onSubmit={handleSubmit(signup)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="First Name"
                  placeholder="abc"
                  {...register('firstName', { required: 'First name is required' })}
                  error={errors.firstName?.message}
                  className="bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                />
                <Input
                  label="Last Name"
                  placeholder="xyz"
                  {...register('lastName', { required: 'Last name is required' })}
                  error={errors.lastName?.message}
                  className="bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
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
                className="bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              />

              <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
                <legend className="text-lg font-semibold text-gray-800 w-full mb-4 col-span-full">Vehicle Information</legend>
                <Input
                  label="Vehicle Color"
                  placeholder="e.g., Black"
                  {...register('vehicleColor', { required: 'Vehicle color is required' })}
                  error={errors.vehicleColor?.message}
                  className="bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                />
                <Input
                  label="Vehicle Plate Number"
                  placeholder="ABC-123"
                  {...register('vehiclePlate', { required: 'Vehicle plate is required' })}
                  error={errors.vehiclePlate?.message}
                  className="bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                />
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
                  <select
                    {...register('vehicleType', { required: 'Vehicle type is required' })}
                    className="bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                  >
                    <option value="">Select Type</option>
                    <option value="bike">Bike</option>
                  </select>
                  {errors.vehicleType && <p className="text-red-500 text-xs mt-1">{errors.vehicleType.message}</p>}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' },
                  })}
                  error={errors.password?.message}
                  className="bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                />
                <Input
                  label="Confirm Password"
                  type="password"
                  placeholder="••••••••"
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (value) => value === password || 'Passwords do not match',
                  })}
                  error={errors.confirmPassword?.message}
                  className="bg-gray-50 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out"
              >
                {isSubmitting ? 'Creating Account...' : 'Sign Up'}
              </Button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-500">
              <p>
                Already have an account?{' '}
                <Link to="/captain-login" className="font-semibold text-blue-600 hover:text-blue-800 hover:underline">Log In</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaptainSignup;
