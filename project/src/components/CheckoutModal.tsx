import { useState } from 'react';
import { X, CreditCard, Mail, Lock } from 'lucide-react';
import { CartItem, supabase } from '../lib/supabase';

interface CheckoutModalProps {
  items: CartItem[];
  onClose: () => void;
  onSuccess: () => void;
}

export function CheckoutModal({ items, onClose, onSuccess }: CheckoutModalProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const total = items.reduce((sum, item) => sum + item.selectedPackage.price, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      for (const item of items) {
        const { error: purchaseError } = await supabase
          .from('purchases')
          .insert({
            user_email: email,
            course_id: item.course.id,
            amount: item.selectedPackage.price,
            status: 'completed',
          });

        if (purchaseError) throw purchaseError;
      }

      alert('Purchase successful! Check your email for course access.');
      onSuccess();
      onClose();
    } catch (err) {
      setError('Failed to process purchase. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={item.course.id} className="flex justify-between text-sm">
                  <div>
                    <span className="text-gray-600">{item.course.title}</span>
                    <span className="text-gray-500 text-xs ml-1">({item.selectedPackage.name})</span>
                  </div>
                  <span className="font-semibold text-gray-900">${item.selectedPackage.price}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 flex justify-between">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
              placeholder="your@email.com"
            />
          </div>

          <div className="mb-6 bg-gray-50 border border-gray-200 p-4 rounded-lg">
            <div className="flex items-start space-x-2">
              <Lock className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-1">Demo Mode</p>
                <p className="text-xs text-gray-600">
                  This is a demo. No payment will be processed.
                </p>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20"
          >
            {loading ? 'Processing...' : 'Complete Purchase'}
          </button>
        </form>
      </div>
    </div>
  );
}
