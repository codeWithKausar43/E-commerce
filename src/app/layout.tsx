// src/app/layout.tsx — Root Layout
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import { SessionProvider } from '@/components/providers/SessionProvider';
import { CartProvider } from '@/components/providers/CartProvider';

export const metadata: Metadata = {
  title: { default: 'Veda Wellness', template: '%s | Veda Wellness' },
  description: 'Discover the Power of Ayurveda — Ancient wisdom for modern life.',
  keywords: ['ayurveda', 'herbal', 'natural', 'wellness', 'supplement'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Suppress unhandled errors from third-party Chrome extensions */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('error', function(event) {
                if (event.filename && (event.filename.startsWith('chrome-extension://') || event.filename.startsWith('moz-extension://'))) {
                  event.stopImmediatePropagation();
                }
              }, true);
              window.addEventListener('unhandledrejection', function(event) {
                if (event.reason && event.reason.stack && (event.reason.stack.includes('chrome-extension://') || event.reason.stack.includes('moz-extension://'))) {
                  event.stopImmediatePropagation();
                }
              }, true);
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <SessionProvider>
          <CartProvider>
            {children}
            <Toaster
              position="top-center"
              toastOptions={{
                duration: 3000,
                style: {
                  background: 'rgba(26,46,26,0.95)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'white',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  fontSize: '14px',
                },
                success: { iconTheme: { primary: '#4e9b4e', secondary: 'white' } },
                error:   { iconTheme: { primary: '#ef4444', secondary: 'white' } },
              }}
            />
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
