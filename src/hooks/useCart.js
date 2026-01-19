import { useContext } from 'react';
import { CartContextObj } from '../context/createCartContext';

export const useCart = () => {
  const context = useContext(CartContextObj);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
