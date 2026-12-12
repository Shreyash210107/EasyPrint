
import axios from 'axios';
import supabase from '../lib/supabase';

const API = axios.create({
  baseURL: 'https://easyprint-9bb0.onrender.com/api',
});

API.interceptors.request.use(async (config) => {
  const {
    data: { session },
    error
  } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`;
  }

  return config;
});

export default API;
