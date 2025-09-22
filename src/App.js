import './App.css';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import AppNavbar from './components/AppNavbar';
import Register from './pages/Register';
import Login from './pages/Login';
import Logout from './pages/Logout';
import Movies from './pages/Movies';
import MovieView from './pages/MovieView';
import { UserProvider } from './context/UserContext';
import AddMovie from './pages/AddMovie';


function App() {

   const hasToken = !!localStorage.getItem('token');
     const [user, setUser] = useState({ id: hasToken ? 'temp' : null, isAdmin: false });
     const [authLoading, setAuthLoading] = useState(hasToken);
   
     const unsetUser = () => {
       localStorage.removeItem('token');
       setUser({ id: null, isAdmin: false });
     };
   
     useEffect(() => {
       const token = localStorage.getItem('token');
       if (!token) {
         setUser({ id: null, isAdmin: false });
         setAuthLoading(false);
         return;
       }
   
       (async () => {
         try {
           const res = await fetch('https://movieapp-api-lms1.onrender.com/users/details', {
             headers: { Authorization: `Bearer ${token}` }
           });
           const data = await res.json();
   
           const id = data?.user?._id ?? data?._id ?? null;
           const isAdmin = data?.user?.isAdmin ?? data?.isAdmin ?? false;
   
           if (id) setUser({ id, isAdmin });
           else {
             localStorage.removeItem('token');
             setUser({ id: null, isAdmin: false });
           }
         } catch {
           localStorage.removeItem('token');
           setUser({ id: null, isAdmin: false });
         } finally {
           setAuthLoading(false);
         }
       })();
     }, []);

    return (
        <UserProvider value={{ user, setUser, unsetUser, authLoading }}>
            <Router>
              <AppNavbar  />
              <Routes>
                  <Route path="/" element={<Movies />} />
                  <Route path="/addMovie" element={<AddMovie />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/movies" element={<Movies />} />
                  <Route path="/movies/:movieId" element={<MovieView />}/>
                  <Route path="/logout" element={<Logout />} />
              </Routes>
            </Router>
        </UserProvider>
    );
}

export default App;
