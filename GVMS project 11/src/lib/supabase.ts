import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/supabase';

// Initialize the Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase URL or Anon Key is missing. Please connect to Supabase.');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// Auth helpers
export const signUp = async (email: string, password: string, userData: any) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: userData,
    },
  });
  
  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

// Visitor management
export const addVisitor = async (visitorData: any) => {
  const { data, error } = await supabase
    .from('visitors')
    .insert({
      name: visitorData.name,
      email: visitorData.email,
      phone: visitorData.phone,
      purpose: visitorData.purpose,
      host: visitorData.host,
      host_department: visitorData.hostDepartment,
      photo: visitorData.photo,
      check_in: new Date().toISOString(),
      status: 'active'
    })
    .select();
  
  return { data, error };
};

export const getVisitors = async () => {
  const { data, error } = await supabase
    .from('visitors')
    .select('*')
    .order('created_at', { ascending: false });
  
  return { data, error };
};

export const getActiveVisitors = async () => {
  const { data, error } = await supabase
    .from('visitors')
    .select('*')
    .eq('status', 'active')
    .order('check_in', { ascending: false });
  
  return { data, error };
};

export const checkoutVisitor = async (id: string) => {
  const { data, error } = await supabase
    .from('visitors')
    .update({ 
      status: 'completed',
      check_out: new Date().toISOString()
    })
    .eq('id', id)
    .select();
  
  return { data, error };
};

export const removeVisitor = async (id: string) => {
  const { error } = await supabase
    .from('visitors')
    .delete()
    .eq('id', id);
  
  return { error };
};