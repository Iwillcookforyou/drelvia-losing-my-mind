import { X, Star, Users, Clock, CheckCircle } from 'lucide-react';
import { Course } from '../lib/supabase';

interface CourseModalProps {
  course: Course;
  onClose: () => void;
  onAddToCart: (course: Course) => void;
}

export function CourseModal({ course, onClose, onAddToCart }: CourseModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-4xl w-full my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-lg">
          <h2 className="text-2xl font-bold text-gray-900">{course.title}</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="relative h-64 bg-gray-200 rounded-lg overflow-hidden mb-6">
            <img
              src={course.image_url}
              alt={course.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <div className="flex items-center space-x-2 text-blue-700 mb-1">
                <Users className="w-5 h-5" />
                <span className="font-semibold">Students</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{course.students_enrolled.toLocaleString()}</p>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
              <div className="flex items-center space-x-2 text-amber-700 mb-1">
                <Star className="w-5 h-5" />
                <span className="font-semibold">Rating</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{course.rating} / 5.0</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
              <div className="flex items-center space-x-2 text-slate-700 mb-1">
                <Clock className="w-5 h-5" />
                <span className="font-semibold">Duration</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{course.duration}</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">About This Course</h3>
            <p className="text-gray-700 leading-relaxed">{course.description}</p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">What You'll Learn</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {course.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Instructor</p>
                <p className="text-lg font-bold text-gray-900">{course.instructor}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Level</p>
                <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded text-sm font-semibold">
                  {course.level}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-gray-200 pt-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Course Price</p>
              <p className="text-4xl font-bold text-gray-900">${course.price}</p>
            </div>
            <button
              onClick={() => {
                onAddToCart(course);
                onClose();
              }}
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
