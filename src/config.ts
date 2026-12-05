// src/config.ts
export const API_BASE_URL = import.meta.env.PROD 
  ? 'https://pharmacy-f2.onrender.com' // آدرس Render شما
  : ''; // در حالت لوکال، آدرس نسبی استفاده می‌شود
