import { X, Check } from 'lucide-react';
import { Course, PricingPackage } from '../lib/supabase';

interface CompareModalProps {
  course: Course;
  onClose: () => void;
  onAddToCart: (course: Course, selectedPackage: PricingPackage) => void;
}

export function CompareModal({ course, onClose, onAddToCart }: CompareModalProps) {
  const allFeatures = Array.from(
    new Set(course.packages.flatMap((pkg) => pkg.features))
  );

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-6xl w-full my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-lg">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{course.title}</h2>
            <p className="text-sm text-gray-600 mt-1">Compare all packages</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {course.packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`border-2 rounded-lg p-6 ${
                  pkg.name === 'Pro'
                    ? 'border-blue-600 bg-blue-50/30'
                    : 'border-gray-200'
                }`}
              >
                <div className="text-center mb-6">
                  {pkg.name === 'Pro' && (
                    <div className="bg-blue-600 text-white text-xs font-bold py-1 px-3 rounded-full inline-block mb-3">
                      MOST POPULAR
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {pkg.name}
                  </h3>
                  <div className="text-4xl font-bold text-gray-900 mb-1">
                    ${pkg.price}
                  </div>
                  <p className="text-sm text-gray-600">one-time payment</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <Check className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    onAddToCart(course, pkg);
                    onClose();
                  }}
                  className={`w-full py-3 rounded-lg font-semibold transition-all shadow-lg ${
                    pkg.name === 'Pro'
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/25'
                      : 'bg-gray-900 text-white hover:bg-gray-800 shadow-gray-900/25'
                  }`}
                >
                  Get {pkg.name}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              What's included in all packages
            </h3>
            <div className="grid md:grid-cols-2 gap-3">
              {course.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Check className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
