'use client';

import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';
import { redirect } from 'next/navigation';

const Admin = () => {
  const handleLogout = async () => {
    const supabase = createClient();

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Error signing out: ', error);
      return;
    }

    return redirect('/auth');
  };

  return (
    <div className='flex flex-col h-svh items-center justify-center'>
      <h1>Admin Page</h1>
      <Button variant='default' onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
};

export default Admin;
