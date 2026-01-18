"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const Navbar = () => {
  const pathname = usePathname();
  
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Research', href: '/research' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="flex items-center gap-2 px-3 py-2 rounded-full border border-white/20 bg-white/70 backdrop-blur-xl shadow-lg shadow-gray-200/40"
      >
        {/* LOGO / INITIAL */}
        <Link href="/" className="px-4 py-1.5 flex items-center gap-2">
          <motion.div 
            whileHover={{ rotate: 180 }}
            className="w-6 h-6 bg-gradient-to-tr from-blue-600 to-purple-500 rounded-md"
          />
          <span className="font-black text-sm tracking-tighter">ANKIT</span>
        </Link>

        <div className="h-4 w-[1px] bg-gray-200 mx-2" />

        {/* NAV LINKS */}
        <div className="flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href} 
                className="relative px-4 py-1.5 text-sm font-medium transition-colors"
              >
                <span className={isActive ? "text-black" : "text-gray-500 hover:text-black"}>
                  {link.name}
                </span>
                
                {/* ACTIVE LINK INDICATOR (The "Pill") */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gray-100 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA EMOJI ANIMATION */}
        <motion.div
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className="ml-2 px-3 cursor-pointer text-lg"
        >
          🚀
        </motion.div>
      </motion.nav>
    </header>
  );
};

export default Navbar;