import { createContext, useEffect, useState } from "react";
import axios from 'axios';
import { BASE_URL } from '../utils/config';

export const ToursContext = createContext();

export const ToursProvider = ({ children }) => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/tours`);
        setTours(response.data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  return (
    <ToursContext.Provider value={{ tours, loading, error }}>
      {children}
    </ToursContext.Provider>
  );
};
