'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/checkin', label: 'Check-in', icon: '✓' },
    { href: '/audio', label: 'Audio', icon: '🎧' },
    { href: '/journal', label: 'Journal', icon: '📝' },
    { href: '/settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-medium-purple/95 backdrop-blur-lg border-t border-white/10 safe-area-bottom z-50">
      <div className="flex justify-around items-center px-2 py-2 max-w-2xl mx-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-link text-xs py-2 px-3 rounded-lg transition-all ${
              pathname === item.href ? 'active bg-vivid-violet/20' : ''
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
