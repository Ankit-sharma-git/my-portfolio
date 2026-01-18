import './globals.css';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
          
        <Navbar />
        <main className="max-w-6xl mx-auto px-8 w-full pt-32">
          {children}
        </main>
       
        <Footer />
      </body>
    </html>
  );
}