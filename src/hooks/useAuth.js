import { useContext } from 'react';
import { AuthContext } from '../context/createAuthContext';

// Custom hook to use auth context (makes it easier to use)
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
