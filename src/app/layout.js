/* eslint-disable @next/next/no-sync-scripts */
import "./globals.css";

export const metadata = {
  title: "Dr. Maya Reynolds",
  description: "Therapy Assignment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* This loads Tailwind from the internet instantly */}
        <script src="https://cdn.tailwindcss.com"></script>
        
        {/* This configures your Sage Green colors */}
        <script dangerouslySetInnerHTML={{ __html: `
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  cream: '#F5F5F0',
                  sage: '#4A5D4E',
                  charcoal: '#2C3333',
                  earth: '#D7C0AE',
                },
                fontFamily: {
                  heading: ['serif'],
                  body: ['sans-serif'],
                }
              }
            }
          }
        `}} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
