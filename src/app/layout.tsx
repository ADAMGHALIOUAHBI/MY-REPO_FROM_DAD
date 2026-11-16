import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Adam Ghali | Future Dreamer',
  description: 'A project dedicated to the future.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="layout-container">
        <header className="fixed-header">
          <div style={{ fontWeight: 'bold', fontSize: '1.2rem', whiteSpace: 'nowrap' }}>Adam Ghali</div>
          <nav>
            <a href="/">Home</a>
            <a href="/login">Login</a>
            <a href="/register">Register</a>
          </nav>
        </header>
        <main className="main-content">{children}</main>
        <footer className="fixed-footer">
          <p style={{ textAlign: 'center' }}>&copy; 2024 Adam Ghali. For Noa. Always. ❤️🚀</p>
        </footer>
      </body>
    </html>
  );
}