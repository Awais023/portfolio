export const siteConfig = {
  name: "Awais Sultan", // PLACEHOLDER
  title: "Test Automation, Cloud & DevOps Engineer",
  email: "042waisi@gmail.com", // PLACEHOLDER
  location: "Lahore, Pakistan",
  links: {
    linkedin: "https://www.linkedin.com/in/awaisautomation/", // PLACEHOLDER
    github: "https://github.com/Awais023", // PLACEHOLDER
  },
};

export type NavItem = {
  label: string;
  href: string;
  showInNav: boolean; // false = footer only
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/", showInNav: true },
  { label: "About", href: "/about", showInNav: true },
  { label: "Experience", href: "/experience", showInNav: true },
  { label: "Skills", href: "/skills", showInNav: true },
  { label: "Projects", href: "/projects", showInNav: true },
  { label: "Journey", href: "/journey", showInNav: true },
  { label: "Education", href: "/education", showInNav: false },
  { label: "Achievements", href: "/achievements", showInNav: false },
  { label: "Certifications", href: "/certifications", showInNav: false },
  { label: "Contact", href: "/contact", showInNav: true },
];
