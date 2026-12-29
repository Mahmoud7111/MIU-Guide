import React from 'react';
import CustomCursor from '@/components/ui/CustomCursor/CustomCursor';

const NotFoundPage = () => {
  return (
    <>
      <CustomCursor />
      <div style={{ height: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
        <h1 style={{ fontSize: '4rem', color: 'var(--brand-text)' }}>404</h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--color-text-muted)' }}>Page Not Found</p>
        <a href="/" style={{ marginTop: '20px', color: 'var(--brand-text)', fontWeight: 'bold' }}>Return Home</a>
      </div>
    </>
  );
};

export default NotFoundPage;
