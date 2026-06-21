import React from 'react';
import Button from './Button';

const RideCard = ({ 
  labelForName = 'Driver',
  ride = {
    from: '123 Main St, New York',
    to: '456 Central Park, NY',
    time: 'Today, 3:30 PM',
    driver: 'John Doe',
    driverMoNo: '+1 (555) 123-4567',
    carNo: 'NY ABC 1234',
    distance: '5.2 km',
    fare: '$18.50',
    status: 'Upcoming',
  }
}) => {
  const statusColor =
    ride.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
    ride.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
    ride.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
    'bg-green-100 text-green-800';

  const showDistance = ride.distance && ride.distance !== '—';

  return (
    <div className="relative bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 p-5">
      {/* Top row: route and distance chip */}
      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center pt-1">
          <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
          <span className="w-px h-8 bg-gray-300 my-0.5" />
          <span className="h-2 w-2 rounded-full bg-red-500"></span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">{ride.from}</p>
          <p className="text-sm text-gray-600 truncate">{ride.to}</p>
          {ride.time && <p className="mt-1 text-xs text-gray-500">{ride.time}</p>}
        </div>
        {showDistance && (
          <div className="shrink-0">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
              {ride.distance}
            </span>
          </div>
        )}
      </div>

      {/* Meta grid */}
      <div className="grid grid-cols-3 gap-4 text-sm mt-4 pt-4 border-t border-gray-100">
        <div>
          <p className="text-gray-500 font-medium">Fare</p>
          <p className="font-bold text-gray-900">{ride.fare}</p>
        </div>
        <div className="col-span-2">
          <p className="text-gray-500 font-medium">Status</p>
          <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase ${statusColor}`}>
            {ride.status}
          </span>
        </div>
        <div>
          <p className="text-gray-500 font-medium">{labelForName}</p>
          <p className="font-semibold text-gray-900 truncate">{ride.driver}</p>
        </div>
        {ride.driverMoNo && (
          <div>
            <p className="text-gray-500 font-medium">Email</p>
            <p className="font-medium text-gray-900 break-all">{ride.driverMoNo}</p>
          </div>
        )}
        <div>
          <p className="text-gray-500 font-medium">Vehicle Number</p>
          <p className="font-medium text-gray-900">{ride.vehicleNo || ride.carNo || '—'}</p>
        </div>
      </div>
    </div>
  );
};

export default RideCard;