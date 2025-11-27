import { Star, Clock, Check } from 'lucide-react';
import { Course, PricingPackage } from '../lib/supabase';

interface CourseCardProps {
  course: Course;
  onAddToCart: (course: Course, selectedPackage: PricingPackage) => void;
  onViewPackage: (course: Course, packageName: string) => void;
  onComparePackages: (course: Course) => void;
}

export function CourseCard({ course, onAddToCart, onViewPackage, onComparePackages }: CourseCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-200">
      <div className="relative h-48 bg-gradient-to-br from-gray-900 to-blue-950 overflow-hidden flex items-center justify-center">
        <img
          src={course.image_url}
          alt={course.title}
          className="w-full h-full object-contain p-6"
        />
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-gray-900 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">
          {course.category}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            {course.level}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-amber-400 fill-current" />
            <span className="text-sm font-bold text-gray-900">{course.rating}</span>
            <span className="text-xs text-gray-500">({course.students_enrolled.toLocaleString()})</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{course.title}</h3>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-2">{course.description}</p>

        <div className="flex items-center text-sm text-gray-500 mb-6">
          <Clock className="w-4 h-4 mr-1.5" />
          <span>{course.duration}</span>
        </div>

        <div className="space-y-3 mb-6">
          {course.packages.map((pkg) => (
            <div key={pkg.name} className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:bg-blue-50/30 transition-all">
              <div className="flex items-center justify-between mb-2">
                <div className="cursor-pointer flex-1" onClick={() => onViewPackage(course, pkg.name)}>
                  <div className="font-bold text-gray-900">{pkg.name}</div>
                  <div className="text-2xl font-bold text-gray-900">${pkg.price}</div>
                </div>
                <button
                  onClick={() => onAddToCart(course, pkg)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all text-sm shadow-lg shadow-blue-600/25"
                >
                  Get {pkg.name}
                </button>
              </div>
              <div className="space-y-1 cursor-pointer" onClick={() => onViewPackage(course, pkg.name)}>
                {pkg.features.slice(0, 3).map((feature, idx) => (
                  <div key={idx} className="flex items-start text-xs text-gray-600">
                    <Check className="w-3 h-3 text-blue-600 mr-1.5 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => onComparePackages(course)}
          className="w-full text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors"
        >
          Compare all packages →
        </button>
      </div>
    </div>
  );
}
