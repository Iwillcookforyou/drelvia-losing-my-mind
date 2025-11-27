import { X, Star, Users, Clock, Check } from 'lucide-react';
import { Course, PricingPackage } from '../lib/supabase';

interface PackageModalProps {
  course: Course;
  packageName: string;
  onClose: () => void;
  onAddToCart: (course: Course, selectedPackage: PricingPackage) => void;
}

export function PackageModal({ course, packageName, onClose, onAddToCart }: PackageModalProps) {
  const selectedPackage = course.packages.find(pkg => pkg.name === packageName);

  if (!selectedPackage) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-2xl w-full my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-lg">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{course.title}</h2>
            <p className="text-sm text-gray-600 mt-1">{selectedPackage.name} Package</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="relative h-48 bg-gradient-to-br from-gray-900 to-blue-950 rounded-lg overflow-hidden mb-6 flex items-center justify-center">
            <img
              src={course.image_url}
              alt={course.title}
              className="w-full h-full object-contain p-6"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <div className="flex items-center space-x-2 text-blue-700 mb-1">
                <Users className="w-5 h-5" />
                <span className="font-semibold text-sm">Students</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{course.students_enrolled.toLocaleString()}</p>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
              <div className="flex items-center space-x-2 text-amber-700 mb-1">
                <Star className="w-5 h-5" />
                <span className="font-semibold text-sm">Rating</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{course.rating} / 5.0</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
              <div className="flex items-center space-x-2 text-slate-700 mb-1">
                <Clock className="w-5 h-5" />
                <span className="font-semibold text-sm">Duration</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{course.duration}</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">About This Course</h3>
            <p className="text-gray-700 leading-relaxed">{course.description}</p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">What's Included in {selectedPackage.name}</h3>
            <div className="space-y-3">
              {selectedPackage.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-gray-200 pt-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">{selectedPackage.name} Package Price</p>
              <p className="text-4xl font-bold text-gray-900">${selectedPackage.price}</p>
            </div>
            <button
              onClick={() => {
                onAddToCart(course, selectedPackage);
                onClose();
              }}
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              Get {selectedPackage.name}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
