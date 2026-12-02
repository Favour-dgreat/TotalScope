import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect, useState } from "react";
import style from "./Navbar.module.css";
import { BsArrowUpRightCircle } from "react-icons/bs";

type NavItem = { label: string; path: string; section?: string };

// Each item scrolls to that section id on the homepage.
const navItems: NavItem[] = [
  { label: "Home", path: "/", section: "home" },
  { label: "Services", path: "/#services", section: "services" },
  { label: "Clients", path: "/#clients", section: "clients" },
  { label: "Testimonials", path: "/#testimonials", section: "testimonials" },
  { label: "Our Flex", path: "/#flex", section: "flex" },
];

const sectionIds = navItems.filter((i) => i.section).map((i) => i.section as string);

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const onHome = pathname === "/";

  // Highlight the homepage section currently in view
  useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [onHome]);

  const scrollToSection = (id: string) => {
    if (onHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    setIsMobileMenuOpen(false);
    if (item.section && onHome) {
      e.preventDefault();
      scrollToSection(item.section);
      history.replaceState(null, "", item.section === "home" ? "/" : `/#${item.section}`);
    }
  };

  const isActive = (item: NavItem) =>
    item.section ? onHome && activeSection === item.section : pathname === item.path;

  return (
    <div className={style.navbar}>
      <Link href="/" onClick={(e) => handleNavClick(e, navItems[0])}>
        <Image
          src="/images/totalscopelogo.png"
          alt="TotalScope"
          width={120}
          height={120}
          className={style.logo}
        />
      </Link>

      {/* Desktop Navigation */}
      <nav className={style.navbarItems}>
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.path}
            onClick={(e) => handleNavClick(e, item)}
            className={`${style.navLink} ${isActive(item) ? style.active : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <motion.button
        className={style.hireButton}
        onClick={() => scrollToSection("contact")}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
      >
        Contact Us
        <span className="ml-2"> <BsArrowUpRightCircle size={20} /> </span>
      </motion.button>

      {/* Mobile Menu Toggle (Hamburger) */}
      <div
        className={`${style.hamburger} ${isMobileMenuOpen ? style.active : ""} lg:hidden`}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Mobile Navigation Portal */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className={style.mobileMenu}
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "circOut" }}
          >
            {navItems.map((item) => (
              <Link key={item.label} href={item.path} onClick={(e) => handleNavClick(e, item)}>
                <motion.span
                  className={`${style.mobileLink} ${isActive(item) ? style.active : ""}`}
                  whileHover={{ scale: 1.1, color: "#4400ff" }}
                >
                  {item.label}
                </motion.span>
              </Link>
            ))}

            <motion.button
              className={style.mobileHireButton}
              onClick={() => {
                scrollToSection("contact");
                setIsMobileMenuOpen(false);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
