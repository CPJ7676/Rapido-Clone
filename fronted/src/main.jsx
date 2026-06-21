import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import BookRideForm from './components/BookRideForm.jsx'
import RideCard from './components/RideCard.jsx'
import RiderProfileCard from './components/RiderProfileCard.jsx'
import UserProvider from './context/UserContext.jsx'
import CaptainProvider from './context/CaptainContext.jsx'
import SocketProvider from './context/SocketContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CaptainProvider>
    <UserProvider>
    <SocketProvider>
    <BrowserRouter>
      <App/>
   </BrowserRouter>
   </SocketProvider>
   </UserProvider>
   </CaptainProvider>
  </StrictMode>,
)
