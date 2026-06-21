import React from 'react';

const CaptainDetails = ({ captain }) => {
  if (!captain) return <p className="text-sm text-gray-500">Loading details...</p>;

  const name = `${captain.fullname?.firstname || ''} ${captain.fullname?.lastname || ''}`.trim();
  const vehicle = captain.vehicle || {};
  const rating = typeof captain.rating === 'number' ? captain.rating.toFixed(1) : 'N/A';

  return (
    <div className="rounded-xl border border-gray-200 p-4 bg-gray-50">
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-full bg-black text-white flex items-center justify-center">
          <i className="ri-user-3-line"></i>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">Captain: {name || '—'}</h3>
          <p className="mt-1 text-sm text-gray-700">
            Vehicle: {vehicle.type || '—'} <span className="mx-1">•</span> Plate: {vehicle.numberPlate || '—'} <span className="mx-1">•</span> Color: {vehicle.color || '—'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CaptainDetails;