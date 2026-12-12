import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";

import { useTheme } from "hooks/useTheme";
import { useMobileMenu } from "hooks/useMobileMenu";
import { SocialLinks } from "components/modules/SocialIcons";
import { scrollToSection } from "../utils/scroll";

const navigationItems = [
  { to: "#cypher", label: "Cypher" },
  { to: "#stack", label: "Tech Stack" },
  { to: "#projects", label: "Projects" },
  { to: "#contact", label: "Contact" },
];

const NavLink = ({ to, label, isActive, onSelect, onClick }) => (
  <a
    href={to}
    aria-current={isActive ? "location" : undefined}
    onClick={(e) => {
      scrollToSection(e, to);
      onSelect(to);
      if (onClick) onClick();
    }}
    className={`block py-2 md:py-1 transition-all duration-300 border-b-2 ${
      isActive
        ? "text-professional-blue dark:text-cyber-blue border-professional-blue dark:border-cyber-blue font-medium"
        : "border-transparent hover:text-professional-blue dark:hover:text-cyber-blue"
    }`}
  >
    {label}
  </a>
);

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const { isOpen, toggle, close } = useMobileMenu();
  const [activeSection, setActiveSection] = useState("#cypher");
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const sectionIds = navigationItems.map((item) => item.to.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollBounds = () => {
      if (window.scrollY < 80) {
        setActiveSection("#cypher");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection("#contact");
      }
    };

    window.addEventListener("scroll", handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBounds);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();

      const handleTabKey = (event) => {
        if (event.key !== "Tab" || !drawerRef.current) return;
        const focusable = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };

      document.addEventListener("keydown", handleTabKey);
      return () => document.removeEventListener("keydown", handleTabKey);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 w-full z-40 h-20 shadow-backdrop backdrop-blur-md border-b border-blight/50 dark:border-bdark/50">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-professional-blue dark:focus:bg-cyber-blue focus:text-white dark:focus:text-dark-gray focus:font-medium focus:shadow-lg"
        >
          Skip to main content
        </a>
        <nav className="max-w-screen-2xl mx-auto flex justify-between items-center h-20 bg-white/30 dark:bg-void-black/30 backdrop-blur-md select-none transition-all duration-300">
          {/* Logo */}
          <div className="text-3xl font-semibold ml-4 md:ml-10 z-20 w-30 font-[UnifrakturMaguntia] tracking-wider text-shadow-glow">
            <a
              href="#cypher"
              aria-label="Cypher, back to top"
              onClick={(e) => {
                if (!(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) {
                  scrollToSection(e, "#cypher");
                  setActiveSection("#cypher");
                }
              }}
            >
              Cypher
            </a>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex gap-10 items-center text-lg">
            {navigationItems.map(({ to, label }) => (
              <li key={to} className="text-shadow-enhanced">
                <NavLink
                  to={to}
                  label={label}
                  isActive={activeSection === to}
                  onSelect={setActiveSection}
                />
              </li>
            ))}
          </ul>

          {/* Desktop Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="hidden md:block mr-4 md:mr-10 md:ml-20 cursor-pointer transition-all duration-200 hover:scale-110 shadow-enhanced p-2 rounded-lg bg-light-gray/50 dark:bg-card-dark/50 backdrop-blur-sm"
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          >
            {isDark ? <Sun size={30} /> : <Moon size={30} />}
          </button>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            onClick={toggle}
            className="md:hidden mr-4 p-2 cursor-pointer transition-all duration-200 hover:scale-110 shadow-enhanced rounded-lg bg-light-gray/50 dark:bg-card-dark/50 backdrop-blur-sm"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 h-screen md:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      {/* Mobile Navigation Menu */}
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`
          fixed top-0 right-0 h-screen w-80 max-w-[85vw]
          bg-white dark:bg-void-black
          transform transition-transform duration-300 ease-in-out z-50
          md:hidden shadow-backdrop border-l border-blight/50 dark:border-bdark/50
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full pt-5 px-6 overflow-y-auto">
          {/* Drawer Top Row */}
          <div className="flex items-center justify-between pb-8">
            <button
              onClick={toggleTheme}
              className="flex items-center gap-3 text-lg cursor-pointer transition-all duration-200 hover:scale-105 text-shadow-enhanced shadow-enhanced p-3 rounded-lg bg-light-gray/50 dark:bg-card-dark/50 backdrop-blur-sm"
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            >
              {isDark ? <Sun size={24} /> : <Moon size={24} />}
              <span className="text-shadow-enhanced">
                {isDark ? "Light Mode" : "Dark Mode"}
              </span>
            </button>

            <button
              ref={closeButtonRef}
              onClick={close}
              className="p-2 cursor-pointer transition-all duration-200 hover:scale-110 shadow-enhanced rounded-lg bg-light-gray/50 dark:bg-card-dark/50 backdrop-blur-sm"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <ul className="flex flex-col gap-6 text-lg">
            {navigationItems.map(({ to, label }) => (
              <li key={to} className="text-shadow-enhanced">
                <NavLink
                  to={to}
                  label={label}
                  isActive={activeSection === to}
                  onSelect={setActiveSection}
                  onClick={close}
                />
              </li>
            ))}
          </ul>

          <div className="mt-10 w-full self-center">
            <div className="border-t border-blight dark:border-bdark w-full h-1"></div>
            <SocialLinks className="justify-center mt-10" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
