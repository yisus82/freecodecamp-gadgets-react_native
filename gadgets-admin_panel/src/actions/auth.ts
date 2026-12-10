'use server';

import { createClient } from '@/lib/supabase/server';

export const authenticate = async (email: string, password: string) => {
  const supabase = await createClient();
  try {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw error;
    }
  } catch (error) {
    console.error('Error during authentication:', error);
    throw error;
  }
};
