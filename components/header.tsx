"use client";
import React, { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";

/* -------------------------------------------------------------------------- */
/*                               INTERNAL ICONS                               */
/* -------------------------------------------------------------------------- */
const ChevronDown = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

const MenuIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/*                                MAIN COMPONENT                              */
/* -------------------------------------------------------------------------- */

interface SubMenuItem {
  name: string;
  href: string;
}

interface NavItem {
  name: string;
  href?: string;
  hasDropdown?: boolean;
  subMenu?: SubMenuItem[];
}

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "Find Tutors", href: "/find-tutor-nearby" },
    { name: "Find Coaches", href: "/find-tutor-nearby?type=coach" },
    { name: "Institutes", href: "/institutes" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "About Us", href: "/about" },
    { name: "FAQs", href: "/faqs" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <div className="w-full relative z-50">
      <header
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "fixed top-0 glass-header shadow-sm py-2 sm:py-2.5"
            : "relative bg-white/95 backdrop-blur-md py-2.5 md:py-3.5 border-b border-slate-100"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo Section */}
          <a href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <img
              src="/image.png"
              alt="Aacharya Academy"
              className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-black text-lg sm:text-xl md:text-2xl text-[#0f223a] tracking-tight leading-none uppercase">
                AACHARYA
              </span>
              <span className="text-[7.5px] sm:text-[8.5px] md:text-[9px] font-black text-amber-500 tracking-wider mt-0.5 uppercase">
                FIND HOME TUTORS NEARBY
              </span>
            </div>
          </a>

          {/* Desktop Navigation - Hidden below XL (1280px) to prevent crowding */}
          <nav className="hidden xl:flex items-center gap-5 2xl:gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href?.split("?")[0] || ""));
              return (
                <div key={item.name} className="relative group">
                  {item.hasDropdown ? (
                    <button className="flex items-center gap-1 text-[15px] font-bold text-slate-700 hover:text-primary transition-colors">
                      {item.name}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className={`text-[15px] font-bold py-1.5 transition-all duration-200 relative ${
                        isActive
                          ? "text-amber-500 border-b-2 border-amber-500"
                          : "text-slate-700 hover:text-amber-500"
                      }`}
                    >
                      {item.name}
                    </a>
                  )}

                  {/* Dropdown Menu */}
                  {item.hasDropdown && (
                    <div className="absolute top-full left-0 pt-4 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden">
                        {item.subMenu?.map((sub) => (
                          <a
                            key={sub.name}
                            href={sub.href}
                            className="block px-5 py-3 text-sm font-medium text-slate-600 hover:text-primary hover:bg-slate-50 transition-colors"
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Section: Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <div className="hidden md:flex items-center gap-3">
              {session ? (
                <>
                  <a
                    href={
                      session.user.role === "ADMIN"
                        ? "/admin"
                        : session.user.role === "TEACHER"
                        ? "/teacher"
                        : session.user.role === "INSTITUTE"
                        ? "/institute"
                        : "/student"
                    }
                    className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-amber-500 transition-all flex items-center gap-1.5"
                  >
                    Dashboard
                  </a>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="px-4 py-2 text-sm font-bold text-red-600 border border-red-100 rounded-xl hover:bg-red-50 transition-all"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <a
                    href="/login"
                    className="px-4 py-2 text-sm font-bold text-slate-800 border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-amber-600 transition-all shadow-sm flex items-center gap-1.5"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-amber-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H8.25" />
                    </svg>
                    <span>Sign In</span>
                  </a>
                  <a
                    href="/signup"
                    className="px-5 py-2 text-sm font-bold text-slate-950 bg-amber-500 hover:bg-amber-600 rounded-xl shadow-sm transition-all hover:scale-102 flex items-center gap-1.5"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-slate-950">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z" />
                    </svg>
                    <span>Sign Up</span>
                  </a>
                </>
              )}
            </div>

            {/* Mobile Hamburger - Visible below XL */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile menu"
              className="xl:hidden p-2 text-slate-700 hover:bg-slate-100/80 active:bg-slate-200 rounded-xl transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <MenuIcon className="w-7 h-7 sm:w-8 sm:h-8" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[100] xl:hidden transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
        <div className={`absolute top-0 right-0 h-full w-[85vw] max-w-xs bg-white shadow-2xl transition-transform duration-300 ease-in-out flex flex-col ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
          
          <div className="p-4 sm:p-5 flex items-center justify-between border-b border-slate-100">
            <div className="flex items-center gap-2">
              <img src="/image.png" alt="Aacharya" className="w-8 h-8 object-contain" />
              <span className="font-extrabold text-slate-900 text-sm">Navigation</span>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)} 
              aria-label="Close menu"
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-full min-w-[40px] min-h-[40px] flex items-center justify-center"
            >
              <XIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-1">
            {navItems.map((item) => (
              <div key={item.name} className="py-1">
                {item.hasDropdown ? (
                  <>
                    <button
                      onClick={() => setMobileSubMenuOpen(mobileSubMenuOpen === item.name ? null : item.name)}
                      className="flex items-center justify-between w-full text-left font-bold text-slate-700 py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`w-5 h-5 transition-transform ${mobileSubMenuOpen === item.name ? "rotate-180 text-primary" : ""}`} />
                    </button>
                    <div className={`pl-4 overflow-hidden transition-all duration-300 ${mobileSubMenuOpen === item.name ? "max-h-60 mt-1" : "max-h-0"}`}>
                      {item.subMenu?.map((sub) => (
                        <a 
                          key={sub.name} 
                          href={sub.href} 
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-2 px-3 text-sm font-semibold text-slate-600 hover:text-primary rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </>
                ) : (
                  <a 
                    href={item.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2.5 px-3 font-bold text-slate-800 hover:text-amber-500 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    {item.name}
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 gap-2.5 flex flex-col">
            {session ? (
              <>
                <a
                  href={
                    session.user.role === "ADMIN"
                      ? "/admin"
                      : session.user.role === "TEACHER"
                      ? "/teacher"
                      : session.user.role === "INSTITUTE"
                      ? "/institute"
                      : "/student"
                  }
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-3 text-center text-slate-800 font-bold border border-slate-200 rounded-xl bg-white shadow-sm"
                >
                  Dashboard
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="w-full py-3 text-center text-red-600 font-bold border border-red-200 rounded-xl bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <a 
                    href="/login" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full py-2.5 text-center text-slate-800 font-extrabold border border-slate-200 rounded-xl bg-white shadow-sm hover:bg-slate-50 flex items-center justify-center gap-1 text-xs sm:text-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-amber-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H8.25" />
                    </svg>
                    Sign In
                  </a>
                  <a 
                    href="/signup" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full py-2.5 text-center text-slate-950 font-extrabold rounded-xl bg-amber-500 hover:bg-amber-600 shadow-sm flex items-center justify-center gap-1 text-xs sm:text-sm"
                  >
                    Sign Up
                  </a>
                </div>
                <a 
                  href="/request-tutor" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-3 text-center text-white bg-slate-900 hover:bg-slate-800 font-bold rounded-xl shadow-md text-xs sm:text-sm"
                >
                  Request a Tutor
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
