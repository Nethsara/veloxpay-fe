import { useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useIdempotencyKey = () => {
  const generateKey = useCallback(() => {
    return uuidv4();
  }, []);

  return { generateKey };
};