import { ShoppingCart } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-blue-950 to-black border-b border-blue-900/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-200 bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', serif" }}>Drelvia Hub</span>
          </div>

          <div className="flex items-center space-x-8">
            <a
              href="#courses"
              onClick={(e) => handleSmoothScroll(e, '#courses')}
              className="text-gray-300 text-sm font-semibold hover:text-blue-400 transition-colors"
            >
              Courses
            </a>
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-300 hover:text-blue-400 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
