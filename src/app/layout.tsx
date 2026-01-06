
import type { Metadata } from 'next';
import './globals.css';
import { ClientProviders } from '@/components/client-providers';

export const metadata: Metadata = {
  title: 'FleetFlow',
  description: 'SaaS for vehicle rental management',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Clean unwanted attrs injected by extensions BEFORE React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Remove any attribute starting with '__processed' or 'cz-' from body
                if (typeof document !== 'undefined') {
                  const body = document.body;
                  if (body) {
                    Array.from(body.attributes).forEach(attr => {
                      if (attr.name.startsWith('__processed') || attr.name.startsWith('cz-')) {
                        body.removeAttribute(attr.name);
                      }
                    });
                  }
                  // Watch for re-injection and remove again
                  const observer = new MutationObserver(() => {
                    Array.from(body.attributes).forEach(attr => {
                      if (attr.name.startsWith('__processed') || attr.name.startsWith('cz-')) {
                        body.removeAttribute(attr.name);
                      }
                    });
                  });
                  observer.observe(body, { attributes: true, attributeOldValue: true });
                }
              })();
            `,
          }}
        />
      </head>
      <body className="font-body antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
