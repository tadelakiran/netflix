import React from 'react';
import Singup from './Singup';
import Login from './Login';
import Profile from './Profile';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Dumm02 = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Singup />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default Dumm02;