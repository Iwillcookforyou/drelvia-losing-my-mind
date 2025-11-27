import { X, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../lib/supabase';

interface CartProps {
  items: CartItem[];
  onClose: () => void;
  onRemoveItem: (courseId: string) => void;
  onCheckout: () => void;
}

export function Cart({ items, onClose, onRemoveItem, onCheckout }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.selectedPackage.price, 0);

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Shopping Cart</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg font-medium">Cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.course.id}
                  className="flex items-center space-x-4 border border-gray-200 p-4 rounded-lg"
                >
                  <img
                    src={item.course.image_url}
                    alt={item.course.title}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.course.title}</h3>
                    <p className="text-sm text-gray-600">{item.selectedPackage.name} Package</p>
                    <p className="text-lg font-bold text-gray-900 mt-1">${item.selectedPackage.price}</p>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.course.id)}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-700 font-medium">Total</span>
              <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
