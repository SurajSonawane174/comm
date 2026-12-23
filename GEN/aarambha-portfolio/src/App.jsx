import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/global.css';
import "./script/global"

// Components
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';

// Pages
import Home from './pages/Home';
import Collections from './pages/Collections';
import Films from './pages/Films';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Preloader />
      <CustomCursor />
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/films" element={<Films />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;