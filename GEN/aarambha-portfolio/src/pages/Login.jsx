import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [accessCode, setAccessCode] = useState('');
  const navigate = useNavigate();

  const handleAccess = (e) => {
    e.preventDefault(); // Prevents page reload if wrapped in a form
    
    // In a real app, this would be an API call to verify the token
    if (accessCode === '1234') {
      navigate('/dashboard');
    } else {
      alert("ACCESS DENIED. TRY 1234.");
      setAccessCode(''); // Clear the input on failure
    }
  };

  return (
    <div className="spa-page">
      <div className="login-overlay">
        <form onSubmit={handleAccess} style={{ textAlign: 'center', width: '100%' }}>
          <span className="sidebar-tag" style={{ border: 'none', marginBottom: '10px', display: 'block' }}>
            IDENTITY VERIFICATION REQUIRED
          </span>
          
          <input 
            type="password" 
            className="neon-input" 
            placeholder="0000" 
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', textAlign: 'center' }}
            autoFocus
          />
          
          <p style={{ marginTop: '30px', opacity: 0.3, letterSpacing: '2px', fontSize: '0.8rem' }}>
            ENTER EVENT ACCESS KEY (DEMO: 1234)
          </p>
          
          <button 
            type="submit" 
            className="btn btn-outline magnetic" 
            style={{ marginTop: '40px', fontSize: '0.6rem' }}
          >
            INITIALIZE LINK
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;