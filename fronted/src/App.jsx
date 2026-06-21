import './App.css';
import UserSignup from './screens/UserSignup';
import UserLogin from './screens/UserLogin';
import UserProfile from './screens/UserProfile';
import UserLogout from './screens/UserLogout';
import CaptainSignup from './screens/CaptainSignup';
import CaptainLogin from './screens/CaptainLogin';
import CaptainLogout from './screens/CaptainLogout';
import { Routes ,Route } from 'react-router-dom';
import UserAuth from './screens/UserAuth';
import UserHome from './screens/UserHome';
import UserRides from './screens/UserRides';
import CaptainHome from './screens/CaptainHome';
import CaptainAuth from './screens/CaptainAuth';
import CaptainProfile from './screens/CaptainProfile';
import CaptainRides from './screens/CaptainRides';
import CaptainRiding from './screens/CaptainRiding';
import Start from './screens/Start';

function App() {

  return (
    <div>
     <Routes>
        <Route path='/' element={<Start/>}/>
        <Route path='/userhome' element={<UserAuth><UserHome/></UserAuth>}/>
        <Route path='/rides' element={<UserAuth><UserRides/></UserAuth>}/>
        <Route path='/captain-home' element={<CaptainAuth><CaptainHome/></CaptainAuth>}/>
        <Route path='/captain-rides' element={<CaptainAuth><CaptainRides/></CaptainAuth>}/>
        <Route path='/captain-riding' element={<CaptainAuth><CaptainRiding/></CaptainAuth>}/>
        <Route path='/signup' element={<UserSignup/>}/>
        <Route path='/login' element={<UserLogin/>}/>
        <Route path='/profile' element={
          <UserAuth>
          <UserProfile/>
          </UserAuth>
        }/>
        <Route path='/logout' element={
          <UserAuth>
            <UserLogout/>
          </UserAuth>
        }/>
        <Route path='/captain-signup' element={<CaptainSignup/>}/>
        <Route path='/captain-login' element={<CaptainLogin/>}/>
        <Route path='/captain-profile' element={<CaptainAuth><CaptainProfile/></CaptainAuth>}/>
         <Route path='/captain-logout' element={
          <CaptainAuth>
          <CaptainLogout/>
          </CaptainAuth>
          }
          />
        <Route path='*' element={<Start/>}/>
      </Routes>
    </div>
  )
}

export default App;
