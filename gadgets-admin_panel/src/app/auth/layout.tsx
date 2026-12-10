import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

const AuthLayout = async ({ children }: { children: React.ReactNode }) => {
  const supabase = await createClient();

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

    if (data.type === 'ADMIN') {
      return redirect('/admin');
    }

    if (data.type === 'USER') {
      return redirect('/');
    }
  }

  return <>{children}</>;
};

export default AuthLayout;
