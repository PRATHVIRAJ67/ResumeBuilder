import { Navigate } from 'react-router-dom';
import { useResumeStore } from '@/store/useResumeStore';

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const user = useResumeStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  return children;
};
