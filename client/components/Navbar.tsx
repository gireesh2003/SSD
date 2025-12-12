import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Chairman's Message", href: "/chairmans-message" },
      { label: "Our Team", href: "/our-team" },
      { label: "Our Locations", href: "/locations" },
      { label: "Disclosure", href: "/disclosure" },
      { label: "Our Approach", href: "/approach" },
    ],
  },
  {
    label: "Activity",
    children: [
      { label: "SEEP", href: "/seep" },
      { label: "Skills for Industry", href: "/skills-for-industry" },
      { label: "Scholarship Program", href: "/scholarship" },
      { label: "Assessment and Certifications", href: "/certifications" },
      { label: "Employment Generation", href: "/employment" },
    ],
  },
  {
    label: "Our Training Programs",
    children: [
      { label: "Certified Backhoe Loader Operator", href: "/backhoe-loader" },
      { label: "Certified Excavator Operator", href: "/excavator-operator" },
      {
        label: "Certified Heavy Equipment Mechanic",
        href: "/equipment-mechanic",
      },
    ],
  },
  {
    label: "Our Partners",
    children: [
      { label: "Our Partners", href: "/partners" },
      { label: "Employers", href: "/employers" },
    ],
  },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

interface DropdownProps {
  items: NavItem[];
  onItemClick?: () => void;
}

const Dropdown = ({ items, onItemClick }: DropdownProps) => (
  <div className="absolute left-0 top-full pt-3 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
    <div className="bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
      {items.map((item, index) => (
        <div key={item.label}>
          {item.href ? (
            <Link
              to={item.href}
              className={`block px-5 py-3 text-gray-700 hover:bg-blue-600 hover:text-white transition-colors text-sm font-medium ${
                index !== items.length - 1 ? "border-b border-gray-100" : ""
              }`}
              onClick={onItemClick}
            >
              {item.label}
            </Link>
          ) : (
            <div
              className={`px-5 py-3 text-gray-700 text-sm font-medium ${
                index !== items.length - 1 ? "border-b border-gray-100" : ""
              }`}
            >
              {item.label}
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

interface MobileMenuProps {
  items: NavItem[];
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ items, isOpen, onClose }: MobileMenuProps) => {
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set());

  const toggleExpand = (label: string) => {
    const newSet = new Set(expandedMenus);
    if (newSet.has(label)) {
      newSet.delete(label);
    } else {
      newSet.add(label);
    }
    setExpandedMenus(newSet);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-39 lg:hidden"
          onClick={onClose}
        />
      )}
      <div
        className={cn(
          "fixed left-0 top-16 h-[calc(100vh-4rem)] w-full bg-white overflow-y-auto transform transition-transform duration-300 lg:hidden z-40 border-t-2 border-gray-200",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <nav className="p-4 space-y-2">
          {items.map((item) => (
            <div key={item.label}>
              {item.href && !item.children ? (
                <Link
                  to={item.href}
                  className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors font-semibold"
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  onClick={() => toggleExpand(item.label)}
                  className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors font-semibold"
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform",
                        expandedMenus.has(item.label) && "rotate-180",
                      )}
                    />
                  )}
                </button>
              )}
              {item.children && expandedMenus.has(item.label) && (
                <div className="ml-4 space-y-1 mt-1 border-l-2 border-blue-400 pl-4 bg-blue-50 rounded-lg">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href || "#"}
                      className="block px-4 py-2 text-sm text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors font-medium"
                      onClick={onClose}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
};

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-40 w-full bg-white border-b-2 border-gray-300 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-2 hover:opacity-90 transition-opacity flex-shrink-0"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                S
              </div>
              <div className="hidden sm:flex flex-col justify-center h-16">
                <span className="text-xs font-bold text-blue-600 leading-none">
                  SWARAJ
                </span>
                <span className="text-xs text-gray-600 leading-none">
                  FOR DEVELOPMENT
                </span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1 h-16">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative group h-16 flex items-center"
                >
                  {item.href && !item.children ? (
                    <Link
                      to={item.href}
                      className="px-3 py-0 text-gray-700 hover:text-blue-600 font-semibold text-xs transition-colors border-b-2 border-transparent hover:border-blue-600 whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button className="px-3 py-0 text-gray-700 hover:text-blue-600 font-semibold text-xs transition-colors flex items-center gap-1 border-b-2 border-transparent hover:border-blue-600 whitespace-nowrap">
                      {item.label}
                      {item.children && (
                        <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" />
                      )}
                    </button>
                  )}
                  {item.children && (
                    <Dropdown
                      items={item.children}
                      onItemClick={() => setIsMobileMenuOpen(false)}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 hover:bg-blue-50 rounded-lg transition-colors h-16 flex items-center"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-blue-600" />
              ) : (
                <Menu className="w-6 h-6 text-blue-600" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        items={navItems}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
