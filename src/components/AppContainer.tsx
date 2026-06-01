import { type FC } from 'react';
import { AppNavigation } from './AppNavigation';

interface AppContainerProps {
  children: React.ReactNode;
}

export const AppContainer: FC<AppContainerProps> = ({ children }) => {
  return (
    <div className="bg-gray-100 h-screen p-4 grid col-auto gap-4 grid-cols-[400px_1fr]">
      <AppNavigation />
      {children}
    </div>
  );
};
