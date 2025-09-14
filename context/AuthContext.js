import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { GoogleLogin } from '@react-oauth/google';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve the token and user info from localStorage
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleGoogleLoginSuccess = async (credentialResponse) => {
    console.log('Received credentialResponse:', credentialResponse);
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/google`,
        {
          token: credentialResponse.credential,
        }
      );
      const { token, user: userData } = response.data;
      const userWithToken = {
        ...userData,
        token,
      };
      setUser(userWithToken);
      localStorage.setItem('user', JSON.stringify(userWithToken));
      navigate('/');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, handleGoogleLoginSuccess, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;