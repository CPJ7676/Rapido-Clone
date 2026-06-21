import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const CaptainLogout = ()=>{
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem('captaintoken');
    axios.get(`${import.meta.env.VITE_BASE_URL}/captains/logout`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).finally(() => {
      localStorage.removeItem('captaintoken');
      navigate('/captain-login');
    })
  }, [navigate]);

  return (
    <div>
      Logging out...
    </div>
  )
}

export default CaptainLogout