import { useForm } from 'react-hook-form';
import Input from './Input';
import Button from './Button';
import HeaderRider from './Header/HeaderRider';

function BookRideForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onSubmit' });

  const onSubmit = (data) => {
    console.log('Search data:', data);
  };

  return (
    <>
      {/* <HeaderRider /> */}
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20 pb-10 px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Book a Ride</h2>
              <p className="text-gray-600 mt-1">Enter your pickup and destination</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <Input
                label="Pickup Location"
                placeholder="Enter pickup address"
                {...register('from', { required: 'Pickup location is required' })}
                error={errors.from?.message}
                icon={
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                }
              />

              <Input
                label="Destination"
                placeholder="Enter destination address"
                {...register('to', { required: 'Destination is required' })}
                error={errors.to?.message}
                icon={
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                }
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-black text-white hover:bg-gray-800"
              >
                {isSubmitting ? 'Searching...' : 'Find Rides'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookRideForm;