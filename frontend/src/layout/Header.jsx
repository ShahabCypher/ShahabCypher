import { Moon, Sun, Menu, X } from "lucide-react";
import { FaGithub, FaTelegram, FaInstagram, FaDiscord } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

import { useTheme } from "hooks/useTheme";
import { useMobileMenu } from "hooks/useMobileMenu";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { isOpen, toggle, close } = useMobileMenu();

  const navigationItems = [
    { to: "#cypher", label: "Cypher" },
    { to: "#stack", label: "Tech Stack" },
    { to: "#projects", label: "Projects" },
    { to: "#contact", label: "Contact" },
  ];

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      if (targetId === "#cypher") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      } else {
        const elementRect = element.getBoundingClientRect();
        const absoluteElementTop = elementRect.top + window.scrollY;
        const middle = absoluteElementTop - 20;

        window.scrollTo({
          top: middle,
          behavior: "smooth",
        });
      }
    }
  };

  const NavLink = ({ to, label, onClick }) => (
    <a
      href={to}
      onClick={(e) => {
        handleSmoothScroll(e, to);
        if (onClick) onClick();
      }}
      className="hover:text-professional-blue dark:hover:text-cyber-blue block py-2 md:py-0 transition-all duration-300"
    >
      {label}
    </a>
  );

  return (
    <header className="fixed top-0 w-full z-50 h-20 shadow-backdrop backdrop-blur-md border-b border-blight/50 dark:border-bdark/50">
      <nav className="max-w-screen-2xl mx-auto flex justify-between items-center h-20 bg-white/30 dark:bg-void-black/30 backdrop-blur-md select-none transition-all duration-300">
        {/* Logo */}
        <h1 className="text-3xl font-semibold ml-4 md:ml-10 z-20 w-30 font-[UnifrakturMaguntia] tracking-wider text-shadow-glow">
          <a
            href="/"
            onClick={(e) => {
              // Already home: a plain click does nothing; modified clicks open a new tab
              if (!(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) e.preventDefault();
            }}
          >
            Cypher
          </a>
        </h1>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-10 items-center text-lg">
          {navigationItems.map(({ to, label }) => (
            <li key={to} className="text-shadow-enhanced">
              <NavLink to={to} label={label} />
            </li>
          ))}
        </ul>

        {/* Desktop Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="hidden md:block mr-4 md:mr-10 md:ml-20 cursor-pointer transition-all duration-200 hover:scale-110 shadow-enhanced p-2 rounded-lg bg-light-gray/50 dark:bg-card-dark/50 backdrop-blur-sm"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={30} /> : <Moon size={30} />}
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={toggle}
          className={`md:hidden mr-4 p-2 transition-all duration-200 hover:scale-110 shadow-enhanced rounded-lg bg-light-gray/50 dark:bg-card-dark/50 backdrop-blur-sm ${
            isOpen ? "z-60" : "z-0"
          }`}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 h-screen md:hidden"
            onClick={close}
            aria-hidden="true"
          />
        )}

        {/* Mobile Navigation Menu */}
        <div
          className={`
          fixed top-0 right-0 h-screen w-80 max-w-[85vw]
        bg-white dark:bg-void-black
          transform transition-transform duration-300 ease-in-out z-50
          md:hidden shadow-backdrop border-l border-blight/50 dark:border-bdark/50
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
        >
          <div className="flex flex-col h-full pt-24 px-6 relative">
            {/* Mobile Theme Toggle */}
            <div className="pt-7 absolute top-0">
              <button
                onClick={toggleTheme}
                className="flex items-center gap-3 text-lg cursor-pointer transition-all duration-200 hover:scale-105 text-shadow-enhanced shadow-enhanced p-3 rounded-lg bg-light-gray/50 dark:bg-card-dark/50 backdrop-blur-sm"
                aria-label={`Switch to ${
                  theme === "dark" ? "light" : "dark"
                } mode`}
              >
                {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
                <span className="text-shadow-enhanced">
                  {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </span>
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <ul className="flex flex-col gap-6 text-lg">
              {navigationItems.map(({ to, label }) => (
                <li key={to} className="text-shadow-enhanced">
                  <NavLink to={to} label={label} onClick={close} />
                </li>
              ))}
            </ul>

            <div className="mt-10 w-full self-center">
              <div className="border-t border-blight dark:border-bdark w-full h-1 "></div>
              <div className="flex items-center justify-center gap-6 text-muted-gray dark:text-medium-gray mt-10 text-2xl *:hover:text-professional-blue *:dark:hover:text-cyber-blue *:transition-all *:duration-300">
                <a href="https://github.com/ShahabCypher" target="_blank">
                  <FaGithub />
                </a>
                <a href="https://t.me/ShahabCypher" target="_blank">
                  <FaTelegram />
                </a>
                <a href="https://instagram.com/shahabcypher" target="_blank">
                  <FaInstagram />
                </a>
                <a
                  href="https://discordapp.com/users/654402138700644372"
                  target="_blank"
                >
                  <FaDiscord />
                </a>
                <a href="https://x.com/ShahabCypher" target="_blank">
                  <BsTwitterX />
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
