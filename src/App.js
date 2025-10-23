import React, { useState, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Produkte from './Produkte';
import Frontpage from './Frontpage';
import Impressum from './Impressum';
import AboutUs from './AboutUs';
import Shop from './Shop';
import LoginPage from './LoginPage';
import ProtectedRoute from './ProtectedRoute';
import Registry from './Registry';
import PrivacyPolicy from './PrivacyPolicy';
import Verify from './Verify';
import MoreDetails from './MoreDetails';
import Galery from './Galery'
import GaleryDetail from './GaleryDetail';
import Energie from './Energie'

const App = () => {

  /*useAuth();
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem("token");

    const headers = {
      "Content-Type": "application/json"
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    fetch("http://localhost:8080/api/auth/login", {
      method: "GET",
      headers: headers
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Fehler beim Abrufen der Backend-Nachricht!");
        }
        return response.text();
      })
      .then(data => {
        console.log("Server Response:", data); 
        setMessage(data);
      })
      .catch(error => console.error("Fehler:", error));
  }, []);*/

  return (
    <BrowserRouter>
      <div>
      
        <Routes>
          <Route path='/' element={<Frontpage />} />
          <Route path='/AboutUs' element={<AboutUs />} />
          <Route path='/LoginPage' element={<LoginPage />} />
          <Route path='/Verify' element={<Verify />} />
          <Route path='/Produkte' element={<Produkte />} />
          <Route path='/Impressum' element={<Impressum />} />
          <Route path='/Produkte' element={<Produkte />} />
          <Route path='/PrivacyPolicy' element={<PrivacyPolicy/>}></Route>
          <Route path='/MoreDetails' element={<MoreDetails />} />
          <Route path='/Galery' element={<Galery />} />
          <Route path="/Galery/:groupName" element={<GaleryDetail />} />
          <Route path='/Energie' element={<Energie />} />
          
          {/* Protected Routes */}
          <Route path='/Shop' element={
            <ProtectedRoute>
              <Shop />
            </ProtectedRoute>
          } />
          <Route path='/Registry' element={<Registry />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
