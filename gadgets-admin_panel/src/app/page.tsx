'use client';

import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();

      const { data: authData } = await supabase.auth.getUser();

      if (authData?.user) {
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('id', authData.user.id)
          .single();

        if (error || !data) {
          console.error('Error fetching user data: ', error);
          return;
        }
        setIsLoggedIn(true);
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const handleClick = () => {
    if (isLoggedIn) {
      handleLogout();
    } else {
      redirect('/auth');
    }
  };

  const handleLogout = async () => {
    const supabase = createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Error signing out: ', error);
      return;
    }

    return redirect('/auth');
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className='flex flex-col h-svh items-center justify-center'>
      <h1>Home Page</h1>
      <Button variant='default' onClick={handleClick}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </Button>
    </div>
  );
};

export default Home;
