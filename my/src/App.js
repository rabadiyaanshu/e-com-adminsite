import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'admin-lte/dist/css/adminlte.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'admin-lte/dist/js/adminlte.min.js';

// Pages
import Login from './Componet/Loginregister/Login';
import Forgotpass from './Componet/Loginregister/Forgotpass';

// Admin Layout and Dashboard
import Layout from './Admin/Layout/Layout'; // layout with sidebar/header
import Dashboard from './Admin/Pages/Dashboard'; // main dashboard
import General from './Admin/Componet/General';
import Data_Table from './Admin/Componet/Data_Table';
import Dashboard2 from './Admin/Pages/Dashboard2';
import Dashboard3 from './Admin/Pages/Dashboard3';
import Widgets from './Admin/Componet/Widgets';
import Dashboard4 from './Admin/Pages/Dashboard4';
import ProductForm from './Admin/Componet/ProductForm';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgotpassword" element={<Forgotpass />} />
        
        {/* Protected/Admin Routes with Layout */}
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Dashboard />} />
          
          {/* Add more nested routes like: <Route path="settings" element={<Settings />} /> */}
        </Route>
        <Route path="/General" element={ <General/> } />
        <Route path="/Data_table" element={ <Data_Table /> } />
        <Route path="/Dashboard2" element={ <Dashboard2/> } />
        <Route path="/Dashboard3" element={ <Dashboard3/> } />
        <Route path="/Dashboard4" element={ <Dashboard4/> } />
        <Route path="/Widgets" element={ <Widgets/> } />
        <Route path="/ProductAdd" element={ <ProductForm/> } />


      </Routes>
    </Router>
  );
}

export default App;
