import { BrowserRouter,Routes,Route,Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login'; import Register from './pages/Register'; import Dashboard from './pages/Dashboard'; import Complaints from './pages/Complaints'; import Departments from './pages/Departments'; import CityMap from './pages/CityMap';
export default function App(){return <AuthProvider><BrowserRouter><Routes><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/" element={<ProtectedRoute><Layout/></ProtectedRoute>}><Route index element={<Dashboard/>}/><Route path="complaints" element={<Complaints/>}/><Route path="departments" element={<Departments/>}/><Route path="map" element={<CityMap/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes></BrowserRouter></AuthProvider>}
