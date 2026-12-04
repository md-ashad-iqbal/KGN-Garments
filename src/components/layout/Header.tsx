import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Grid,
  Heart,
  Home as HomeIcon,
  LogOut,
  MapPin,
  MessageCircle,
  MoreVertical,
  Package,
  ShieldCheck,
  ShoppingBag,
  User,
} from 'lucide-react';
import BrandLogo from '@/components/common/BrandLogo';
import SearchBar from '@/components/layout/SearchBar';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import { useWishlist } from '@/context/WishlistContext';
import { CATEGORIES } from '@/data/categories';

export default function Header() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const { productIds } = useWishlist();
  const { settings, openWhatsApp } = useStoreSettings();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleSignOut = () => {
    closeMenu();
    logout();
    navigate('/');
  };

  const isHome = pathname === '/';

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DED2] bg-[#FCFAF6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-1.5 gap-y-2 px-3 py-2.5 sm:gap-x-3 md:flex-nowrap md:px-6 md:py-3">
        {/* Brand Logo (Left) */}
        <Link to="/" className="shrink-0 focus:outline-none">
          <BrandLogo variant="dark" compact />
        </Link>

        {/* Explicit Separate HOME Button */}
        <Link
          to="/"
          aria-current={isHome ? 'page' : undefined}
          className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-semibold tracking-wide transition sm:gap-1.5 sm:px-3 sm:text-xs ${
            isHome
              ? 'border-[#39332D] bg-[#39332D] text-[#FCFAF6]'
              : 'border-[#E5DED2] bg-[#F7F3EB] text-[#292722] hover:border-[#777168]'
          }`}
        >
          <HomeIcon className="h-3.5 w-3.5" />
          <span>HOME</span>
        </Link>

        {/* Search Bar positioned close to Logo / HOME */}
        <div className="order-3 w-full md:order-none md:ml-1 md:flex-1 md:max-w-xl">
          <SearchBar />
        </div>

        {/* Right Controls: Cart + Top-Right Three-Dot Menu */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            to="/cart"
            aria-label={`Shopping bag, ${itemCount} items`}
            className="relative inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#39332D] px-2 text-xs font-semibold text-[#FCFAF6] transition hover:bg-[#292722] sm:h-9 sm:px-3"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F7F3EB] px-1 text-[10px] font-bold text-[#292722]">
              {itemCount}
            </span>
          </Link>

          {/* Three-Dot Menu Container */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DED2] bg-[#F7F3EB] text-[#292722] transition hover:border-[#777168] sm:h-9 sm:w-9"
            >
              <MoreVertical className="h-4 w-4" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                aria-label="Store navigation menu"
                className="absolute right-0 top-full z-50 mt-2 max-h-[82vh] w-64 overflow-y-auto rounded-xl border border-[#E5DED2] bg-[#FCFAF6] p-3 text-[#292722] shadow-lift sm:w-72"
              >
                {/* Primary Store Links */}
                <div className="space-y-0.5 border-b border-[#E5DED2] pb-2.5">
                  <Link
                    to="/"
                    onClick={closeMenu}
                    role="menuitem"
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-[#292722] hover:bg-[#F7F3EB]"
                  >
                    <HomeIcon className="h-4 w-4 text-[#777168]" />
                    Home
                  </Link>
                  <Link
                    to="/categories"
                    onClick={closeMenu}
                    role="menuitem"
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-[#292722] hover:bg-[#F7F3EB]"
                  >
                    <Grid className="h-4 w-4 text-[#777168]" />
                    All Categories
                  </Link>
                  <Link
                    to="/products"
                    onClick={closeMenu}
                    role="menuitem"
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-[#292722] hover:bg-[#F7F3EB]"
                  >
                    All Men&apos;s Jeans
                  </Link>
                </div>

                {/* 5 Denim Categories */}
                <div className="border-b border-[#E5DED2] py-2.5">
                  <p className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#777168]">
                    Jeans Fits
                  </p>
                  <div className="space-y-0.5">
                    {CATEGORIES.map((category) => (
                      <Link
                        key={category.key}
                        to={`/category/${category.key}`}
                        onClick={closeMenu}
                        role="menuitem"
                        className="block rounded-lg px-2.5 py-1.5 text-sm text-[#292722] hover:bg-[#F7F3EB]"
                      >
                        {category.label}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Collections */}
                <div className="border-b border-[#E5DED2] py-2.5">
                  <p className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#777168]">
                    Collections
                  </p>
                  <div className="space-y-0.5 text-sm">
                    <Link
                      to="/products?new=1"
                      onClick={closeMenu}
                      role="menuitem"
                      className="block rounded-lg px-2.5 py-1.5 text-[#292722] hover:bg-[#F7F3EB]"
                    >
                      New Arrivals
                    </Link>
                    <Link
                      to="/products?bestseller=1"
                      onClick={closeMenu}
                      role="menuitem"
                      className="block rounded-lg px-2.5 py-1.5 text-[#292722] hover:bg-[#F7F3EB]"
                    >
                      Best Sellers
                    </Link>
                    <Link
                      to="/products?trending=1"
                      onClick={closeMenu}
                      role="menuitem"
                      className="block rounded-lg px-2.5 py-1.5 text-[#292722] hover:bg-[#F7F3EB]"
                    >
                      Popular Styles
                    </Link>
                  </div>
                </div>

                {/* Customer Links & Store Info */}
                <div className="space-y-0.5 pt-2.5 text-sm">
                  <Link
                    to="/wishlist"
                    onClick={closeMenu}
                    role="menuitem"
                    className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[#292722] hover:bg-[#F7F3EB]"
                  >
                    <span className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-[#777168]" />
                      Wishlist
                    </span>
                    <span className="text-xs font-semibold text-[#777168]">{productIds.length}</span>
                  </Link>
                  <Link
                    to="/support"
                    onClick={closeMenu}
                    role="menuitem"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[#292722] hover:bg-[#F7F3EB]"
                  >
                    <MapPin className="h-4 w-4 text-[#777168]" />
                    Store &amp; Contact
                  </Link>
                  <Link
                    to={isAuthenticated ? '/account' : '/login'}
                    onClick={closeMenu}
                    role="menuitem"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[#292722] hover:bg-[#F7F3EB]"
                  >
                    <User className="h-4 w-4 text-[#777168]" />
                    {isAuthenticated && user ? user.name.split(' ')[0] : 'Account / Sign In'}
                  </Link>
                  <Link
                    to="/orders"
                    onClick={closeMenu}
                    role="menuitem"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[#292722] hover:bg-[#F7F3EB]"
                  >
                    <Package className="h-4 w-4 text-[#777168]" />
                    My Orders
                  </Link>
                  <Link
                    to={isAdmin ? '/admin' : '/admin/login'}
                    onClick={closeMenu}
                    role="menuitem"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[#777168] hover:bg-[#F7F3EB] hover:text-[#292722]"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    {isAdmin ? 'Admin Dashboard' : 'Admin Login'}
                  </Link>

                  {isAuthenticated && (
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-medium text-[#777168] hover:bg-[#F7F3EB] hover:text-[#292722]"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      openWhatsApp({
                        message: "Hello KGN GARMENTS, I have an enquiry about men's jeans.",
                      });
                    }}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#39332D] px-3 py-2 text-xs font-semibold text-[#FCFAF6] hover:bg-[#292722]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp {settings.whatsappDisplay}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
