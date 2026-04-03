import { ReactNode } from 'react';
import StreamProvider from '@/providers/StreamProvider';

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <StreamProvider>
      <main>{children}</main>
    </StreamProvider>
  );
};

export default RootLayout;
