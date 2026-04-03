import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';

import LandingPage from '@/components/LandingPage';

const HomePage = async () => {
  const { userId } = await auth();

  if (userId) {
    redirect('/dashboard');
  }

  return <LandingPage />;
};

export default HomePage;
