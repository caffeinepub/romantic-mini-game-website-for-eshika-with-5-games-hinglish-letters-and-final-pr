import { Outlet } from '@tanstack/react-router';

export function AppLayout() {
  return (
    <div className="min-h-screen romantic-gradient dark:romantic-gradient-dark">
      <Outlet />
    </div>
  );
}
