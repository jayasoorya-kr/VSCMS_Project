import { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 > Date.now()) {
            setUser({ 
                user_id: decoded.user_id, 
                email: decoded.email, 
                role: decoded.role 
            }); 
        } else {
            logout();
        }
      } catch (error) {
        logout();
      }
    }
    setLoading(false);
  }, []);

  // --- LOGIN FUNCTION (EMAIL ONLY) ---
  const login = async (email, password) => {
    try {
      // We send 'email' directly now
      const response = await api.post('auth/login/', { email, password });
      
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);
      
      const decoded = jwtDecode(response.data.access);
      
      setUser({ 
          user_id: decoded.user_id, 
          email: email, 
          role: response.data.role // Read role from response directly
      });
      
      navigate('/dashboard');
    } catch (error) {
      console.error("Login failed", error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
    navigate('/', { replace: true });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};