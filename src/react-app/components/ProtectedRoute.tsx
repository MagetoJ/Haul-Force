import { ReactNode } from 'react';
import { useUser } from '@/react-app/hooks/useUser';
import type { UserRole } from '@/shared/types';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
  redirectTo?: string;
}

export default function ProtectedRoute({ 
  children, 
  allowedRoles, 
  redirectTo = '/login' 
}: ProtectedRouteProps) {
  const { user } = useUser();

  // If no user is logged in, redirect to login
  if (!user) {
    window.location.href = redirectTo;
    return null;
  }

  // If specific roles are required and user doesn't have permission
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect based on user's actual role
    switch (user.role) {
      case 'client':
        window.location.href = '/client';
        break;
      case 'driver':
        window.location.href = '/driver';
        break;
      case 'admin':
      case 'dispatcher':
        window.location.href = '/admin';
        break;
      default:
        window.location.href = '/';
    }
    return null;
  }

  return <>{children}</>;
}
