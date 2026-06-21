import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const currency = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0);

const CaptainEarnings = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const fetchRides = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/captain/my`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('captaintoken')}`,
          },
        });
        setRides(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.error('Failed to load captain rides', e);
        setError('Unable to load earnings right now');
      } finally {
        setLoading(false);
      }
    };
    fetchRides();
  }, []);

  const stats = useMemo(() => {
    const completed = rides.filter((r) => r.status === 'completed');

    const sum = (arr) => arr.reduce((acc, r) => acc + (Number(r.fare) || 0), 0);

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const startOf7Days = new Date();
    startOf7Days.setDate(startOf7Days.getDate() - 6);
    startOf7Days.setHours(0, 0, 0, 0);

    const isToday = (d) => new Date(d) >= startOfToday;
    const isLast7Days = (d) => new Date(d) >= startOf7Days;

    const todayCompleted = completed.filter((r) => isToday(r.createdAt));
    const weekCompleted = completed.filter((r) => isLast7Days(r.createdAt));

    return {
      totalEarnings: sum(completed),
      totalCompleted: completed.length,
      todayEarnings: sum(todayCompleted),
      todayCompleted: todayCompleted.length,
      weekEarnings: sum(weekCompleted),
      weekCompleted: weekCompleted.length,
    };
  }, [rides]);

  return (
    <div className="mt-3 p-4 rounded-lg bg-gray-50 border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-lg font-semibold">Earnings</h4>
        {loading && <span className="text-sm text-gray-500">Loading…</span>}
      </div>
      {error ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="p-3 rounded-md bg-white border">
            <p className="text-gray-500">Today</p>
            <p className="text-base font-bold">{currency(stats.todayEarnings)}</p>
            <p className="text-gray-500">{stats.todayCompleted} rides</p>
          </div>
          <div className="p-3 rounded-md bg-white border">
            <p className="text-gray-500">Last 7 days</p>
            <p className="text-base font-bold">{currency(stats.weekEarnings)}</p>
            <p className="text-gray-500">{stats.weekCompleted} rides</p>
          </div>
          <div className="p-3 rounded-md bg-white border col-span-2">
            <div className="flex items-center justify-between">
              <p className="text-gray-600">Total earnings</p>
              <p className="text-base font-bold">{currency(stats.totalEarnings)}</p>
            </div>
            <p className="text-gray-500 mt-1">Completed rides: {stats.totalCompleted}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaptainEarnings;
