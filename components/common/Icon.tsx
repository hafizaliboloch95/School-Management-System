
import React from 'react';

interface IconProps {
  name: 'user' | 'lock' | 'eye' | 'eye-off' | 'mail' | 'arrow-right' | 'alert-triangle' | 'check-circle' | 'calendar' | 'book-open' | 'clipboard-list' | 'check' | 'x' | 'clock' | 'pie-chart' | 'file-text' | 'dollar-sign' | 'receipt' | 'trending-up' | 'tag' | 'users' | 'briefcase' | 'file-plus' | 'search' | 'barcode' | 'arrow-up-right' | 'arrow-down-left' | 'home' | 'megaphone' | 'message-square' | 'bell' | 'award' | 'send' | 'paperclip' | 'mic' | 'video' | 'menu' | 'cpu' | 'shield' | 'google' | 'microsoft' | 'zap' | 'stripe' | 'twilio' | 'aws' | 'google-classroom' | 'star' | 'shield-check' | 'trophy' | 'vial' | 'bus' | 'map' | 'fuel' | 'tool' | 'alert-circle' | 'navigation' | 'map-pin' | 'building' | 'bed' | 'utensils' | 'coffee';
  className?: string;
}

const icons: Record<IconProps['name'], React.ReactNode> = {
  user: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  lock: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  eye: (
     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  'eye-off': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a10.052 10.052 0 013.435-5.116m5.116-3.435A10.052 10.052 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.05 10.05 0 01-1.898 3.132m-4.008 2.502A3 3 0 0112 15a3 3 0 01-3-3 2.986 2.986 0 01.12-1.002m3.88-2.58A3 3 0 0115 12m-12 0h1.5M21 12h-1.5m-15.035 6.035l1.06-1.06M19.965 4.035l-1.06 1.06M3 3l18 18" />
    </svg>
  ),
  mail: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  'arrow-right': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  'alert-triangle': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  'check-circle': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  calendar: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  'book-open': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  'clipboard-list': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  check: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  x: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  clock: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  'pie-chart': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9 9 0 006.072 18.945M12 21a9 9 0 100-18v18z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9.512A9.006 9.006 0 0121 12a9 9 0 01-9 9m-9-9a9 9 0 019-9" />
    </svg>
  ),
  'file-text': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  'dollar-sign': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V6m0 12v-2" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h8" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
    </svg>
  ),
  receipt: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  'trending-up': (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
  ),
  tag: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4H4a2 2 0 00-2 2v10a2 2 0 002 2h11l5-5V6a2 2 0 00-2-2h-7M9 9a2 2 0 100-4 2 2 0 000 4z" />
      </svg>
  ),
  users: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.282-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.282.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
  ),
  briefcase: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  'file-plus': (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
  ),
  search: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  barcode: (
     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 4v16M10 4v16M15 4v16M20 4v16" />
    </svg>
  ),
  'arrow-up-right': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9l5-5m0 0h-5m5 0v5m-1 1l-6 6" />
    </svg>
  ),
  'arrow-down-left': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 15l-5 5m0 0v-5m0 5h5m1-1l6-6" />
    </svg>
  ),
  home: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  megaphone: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V4.5a1.5 1.5 0 013 0v1.382a13.974 13.974 0 00-3 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.5 11.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12a8.5 8.5 0 0115 5.5V18a1 1 0 01-1 1h-3.5a1 1 0 01-1-1v-1.5a.5.5 0 00-1 0V18a1 1 0 01-1 1H7a1 1 0 01-1-1v-.5A8.5 8.5 0 014 12z" />
    </svg>
  ),
  'message-square': (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
  ),
    bell: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.73 21a2 2 0 01-3.46 0" />
      </svg>
  ),
  award: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  send: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  ),
  paperclip: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
    </svg>
  ),
  mic: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
  ),
  video: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  menu: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  cpu: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
          <rect x="9" y="9" width="6" height="6"></rect>
          <line x1="9" y1="1" x2="9" y2="4"></line>
          <line x1="15" y1="1" x2="15" y2="4"></line>
          <line x1="9" y1="20" x2="9" y2="23"></line>
          <line x1="15" y1="20" x2="15" y2="23"></line>
          <line x1="20" y1="9" x2="23" y2="9"></line>
          <line x1="20" y1="14" x2="23" y2="14"></line>
          <line x1="1" y1="9" x2="4" y2="9"></line>
          <line x1="1" y1="14" x2="4" y2="14"></line>
      </svg>
  ),
  shield: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  google: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px">
      <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
      <path fill="#FF3D00" d="M6.306,14.691l6.06,4.733C14.64,15.109,18.962,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
      <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.619-3.317-11.283-7.946l-6.06,4.733C9.656,39.663,16.318,44,24,44z"/>
      <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C41.38,36.218,44,30.668,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
    </svg>
  ),
  microsoft: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" width="21px" height="21px">
      <path fill="#f25022" d="M1 1h9v9H1z"/>
      <path fill="#00a4ef" d="M1 11h9v9H1z"/>
      <path fill="#7fba00" d="M11 1h9v9h-9z"/>
      <path fill="#ffb900" d="M11 11h9v9h-9z"/>
    </svg>
  ),
  zap: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  ),
  stripe: (
    <svg viewBox="0 0 81 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M66.49 35.5H75.54L65.82 23.11C69.93 22.46 72.5 19.45 72.5 15.34C72.5 9.94 68.39 6.84 62.13 6.84H49V35.5H57.65V20.25H61.64L66.49 35.5ZM57.65 14.39V12.98H61.9C64.3 12.98 65.5 13.9 65.5 15.65C65.5 17.58 64.13 18.23 62.02 18.23H57.65V14.39Z" fill="#635BFF"></path>
      <path d="M80.09 26.6C80.09 31.9 75.81 35.5 70.06 35.5C64.13 35.5 60 31.72 60 26.15C60 20.58 64.3 16.98 70.06 16.98C72.88 16.98 75.38 18.06 76.99 19.98L72.41 23.33C71.6 22.42 70.67 22.06 69.57 22.06C67.36 22.06 66.32 23.42 66.32 25.83V26.15C66.32 28.73 67.53 30.1 69.74 30.1C70.84 30.1 71.95 29.56 72.73 28.35L77.3 31.45C75.55 34 72.88 35.5 70.06 35.5C64.13 35.5 60 31.72 60 26.15C60 20.58 64.3 16.98 70.06 16.98C75.81 16.98 80.09 20.41 80.09 26.6Z" transform="translate(-29.35)" fill="#635BFF"></path>
      <path d="M46.6 35.5H55.48V0.5H46.6V35.5Z" transform="translate(-23.4)" fill="#635BFF"></path>
      <path d="M29.25 35.5H38.13V0.5H29.25V35.5Z" transform="translate(-18.5)" fill="#635BFF"></path>
      <path d="M12.28 27.94C12.28 32.22 15.63 35.5 20.58 35.5C26.15 35.5 30.26 32.05 30.26 27.61C30.26 22.21 25.16 19.39 19.59 18.29L16.49 17.64C15.46 17.47 15.13 16.98 15.13 16.2C15.13 15.28 15.95 14.63 17.32 14.63C18.52 14.63 20.07 15.12 21.37 16.2L24.3 12.3C22.29 10.62 19.9 9.84 17.49 9.84C12.93 9.84 9.49 12.47 9.49 16.2C9.49 20.48 13.43 22.87 18.09 23.78L21.2 24.43C22.58 24.69 22.92 25.34 22.92 26.15C22.92 27.25 21.82 28.03 20.24 28.03C18.52 28.03 16.65 27.16 15.13 25.84L12.28 27.94Z" transform="translate(-5.5)" fill="#635BFF"></path>
      <path d="M0.5 35.5H8.6V20.41L13.8 0.5H5.86L2.31 15.93H1.98L5.53 0.5H-2.61L-7.81 20.41V35.5H0.5Z" transform="translate(7.81)" fill="#635BFF"></path>
    </svg>
  ),
  twilio: (
     <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm.01 1.772c5.658 0 10.242 4.584 10.242 10.238s-4.584 10.238-10.242 10.238S1.778 17.668 1.778 12 6.362 1.772 12.01 1.772zm-3.95 4.352c-1.39 0-2.518 1.127-2.518 2.518s1.127 2.518 2.518 2.518 2.518-1.127 2.518-2.518-1.128-2.518-2.518-2.518zm0 1.294c.677 0 1.224.547 1.224 1.224s-.547 1.224-1.224 1.224-1.224-.547-1.224-1.224.547-1.224 1.224-1.224zm7.9 0c-1.39 0-2.518 1.127-2.518 2.518s1.127 2.518 2.518 2.518 2.518-1.127 2.518-2.518-1.128-2.518-2.518-2.518zm0 1.294c.677 0 1.224.547 1.224 1.224s-.547 1.224-1.224 1.224-1.224-.547-1.224-1.224.547-1.224 1.224-1.224zm-3.95 3.52c-2.43 0-4.398 1.968-4.398 4.398s1.968 4.398 4.398 4.398 4.398-1.968 4.398-4.398-1.968-4.398-4.398-4.398zm0 1.293c1.716 0 3.105 1.389 3.105 3.105s-1.389 3.105-3.105 3.105-3.105-1.389-3.105-3.105 1.389-3.105 3.105-3.105z" fill="#F22F46"/>
    </svg>
  ),
  aws: (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.431 2.373L12 1.5l-1.432.873L4.12 6.064l.325 3.465 1.432-.872-.216-2.31 6.339-3.873 6.338 3.873-.215 2.31 1.432.872.325-3.465-6.447-3.691zM4.12 17.936l6.447 3.691L12 22.5l1.432-.873 6.448-3.691-.326-3.465-1.432.873.216 2.31-6.338 3.873-6.339-3.873.216-2.31-1.432-.873-.325 3.465zM22.091 9.529l-1.432 1.487c-.07.073-.153.133-.248.181v1.606c.095.048.178.108.248.181l1.432 1.487c.224.233.348.541.348.861v1.077c0 .32-.124.628-.348.861l-1.432 1.487c-.07.073-.153.133-.248.181v1.604c.095.05.178.11.248.183l1.432 1.487c.224.233.348.541.348.861v.318h-1.637a.35.35 0 01-.248-.102l-1.431-1.487a.363.363 0 01-.1-.249v-1.606a.344.344 0 01-.248-.306.344.344 0 01.248-.306v-1.077a.344.344 0 01-.248-.306c.148-.22.148-.518 0-.734v-1.075c0-.124.05-.237.127-.317a.342.342 0 01.121-.09v-1.606a.363.363 0 01.1-.249l1.431-1.487a.35.35 0 01.248-.102h1.637v.318c0 .32-.124.628-.348.861zM1.909 9.529l1.432 1.487c.07.073.153.133.248.181v1.606c-.095.048-.178.108-.248.181L1.909 14.47c-.224.233-.348.541-.348.861v1.077c0 .32.124.628.348.861l1.432 1.487c.07.073.153.133.248.181v1.604c-.095.05-.178.11-.248.183L1.909 22.01c-.224.233-.348.541-.348.861v.318h1.637c.096 0 .18-.04.248-.102l1.431-1.487a.363.363 0 01.1-.249v-1.606c.098-.05.18-.11.248-.181.07-.074.1-.17.1-.277v-1.077c0-.106-.03-.203-.1-.277a.344.344 0 01-.248-.306V12.7c0-.124.05-.237.127-.317a.342.342 0 01.121-.09V10.77a.363.363 0 01.1-.249l1.431-1.487a.35.35 0 01.248-.102H1.561v.318c0 .32.124.628.348.861z" fill="#FF9900"/>
    </svg>
  ),
  'google-classroom': (
     <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.012 16.208c0 .889-.721 1.609-1.61 1.609-.888 0-1.608-.72-1.608-1.609s.72-1.609 1.608-1.609c.889 0 1.61.72 1.61 1.609zm-8.024 0c0 .889-.721 1.609-1.609 1.609-.888 0-1.609-.72-1.609-1.609s.721-1.609 1.609-1.609c.888 0 1.609.72 1.609 1.609zm4.012-3.218c0 .888-.72 1.608-1.609 1.608-.888 0-1.608-.72-1.608-1.608s.72-1.609 1.608-1.609c.889 0 1.609.72 1.609 1.609zM19.932 4H4.068C2.926 4 2 4.926 2 6.068v11.864C2 19.074 2.926 20 4.068 20h15.864C21.074 20 22 19.074 22 17.932V6.068C22 4.926 21.074 4 19.932 4z" fill="#2AA569"/>
    </svg>
  ),
  star: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  ),
  'shield-check': (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  trophy: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18zm0 0V3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 11c0 2.21-1.79 4-4 4s-4-1.79-4-4" />
    </svg>
  ),
  vial: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a1.575 1.575 0 10-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 013.15 0v1.5m-3.15 0l.075 5.925m3.075-.75V4.575m0 0a1.575 1.575 0 013.15 0V15M6.9 7.575a1.575 1.575 0 10-3.15 0v8.175a6.75 6.75 0 006.75 6.75h2.018a5.25 5.25 0 005.25-5.25v-2.175a3.375 3.375 0 00-3.375-3.375H10.5" />
    </svg>
  ),
  bus: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  ),
  map: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.159.69.159 1.006 0z" />
    </svg>
  ),
  fuel: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1.001A3.75 3.75 0 0012 18z" />
    </svg>
  ),
  tool: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.014a4.5 4.5 0 00-6.486-6.342c-.54.686-.833 1.653-.833 2.683a6.97 6.97 0 01-1.55 4.436c-.53 1.126-1.288 1.916-2.084 2.223a.5.5 0 01-.697-.478c0-1.222.39-2.354 1.06-3.26.407-.546.775-1.16.998-1.825H8.603c.224.665.59 1.279.998 1.825.67.906 1.06 2.038 1.06 3.26a.5.5 0 01-.697.478c-.796-.307-1.554-1.097-2.084-2.223a6.97 6.97 0 01-1.55-4.436c0-1.03.293-1.997.833-2.683a4.5 4.5 0 00-6.486 6.342c.58-.174 1.192-.15 1.743.014.784.232 1.438.762 1.855 1.536.53 1.126 1.288 1.916 2.084 2.223a.5.5 0 01.697.478c0 1.222-.39 2.354-1.06 3.26-.407.546-.775 1.16-.998 1.825h5.006c-.224-.665-.59-1.279-.998-1.825-.67-.906-1.06-2.038-1.06-3.26a.5.5 0 01.697-.478c.796.307 1.554 1.097 2.084 2.223a6.97 6.97 0 011.55 4.436c0 1.03-.293 1.997-.833 2.683a4.5 4.5 0 006.486-6.342c-.58.174-1.192.15-1.743-.014-.784-.232-1.438-.762-1.855-1.536z" />
    </svg>
  ),
  'alert-circle': (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
  ),
  navigation: (
     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  ),
  'map-pin': (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
  ),
  building: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
  ),
  bed: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 0h-7.5" />
    </svg>
  ),
  utensils: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 11.25H3m18 0h-1.5M4.5 14.25H3m18 0h-1.5M3 17.25h1.5m13.5 0H18M4.125 2.25h1.575c.326 0 .633.064.915.181.286.12.544.286.763.492l1.37 1.295a3.75 3.75 0 011.064 2.557v2.7c0 1.657-1.343 3-3 3s-3-1.343-3-3v-2.7c0-.995.395-1.949 1.064-2.557l1.37-1.295A2.251 2.251 0 004.125 2.25z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 17.25v3.75H3v-3.75m18 0V8.25a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 8.25v9m18 0V8.25m0 0H3" />
      </svg>
  ),
  coffee: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
  )
};

const Icon: React.FC<IconProps> = ({ name, className = 'w-6 h-6' }) => {
    // Fallback to a question mark or empty div if icon is missing to prevent crashes
    const iconElement = icons[name] || <div className={className} style={{backgroundColor: 'currentColor', opacity: 0.2}} />;
    return <div className={className}>{iconElement}</div>;
};

export default Icon;
