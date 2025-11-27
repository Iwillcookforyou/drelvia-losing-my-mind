import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BenefitsSection } from './components/BenefitsSection';
import { CourseCard } from './components/CourseCard';
import { PackageModal } from './components/PackageModal';
import { CompareModal } from './components/CompareModal';
import { Cart } from './components/Cart';
import { CheckoutModal } from './components/CheckoutModal';
import { FAQ } from './components/FAQ';
import { Course, CartItem, PricingPackage, supabase } from './lib/supabase';

function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [showCompare, setShowCompare] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse || showCart || showCheckout || showCompare) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCourse, showCart, showCheckout, showCompare]);

  const fetchCourses = async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .order('is_featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCourses(data || []);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (course: Course, selectedPackage: PricingPackage) => {
    if (!cart.find((item) => item.course.id === course.id)) {
      setCart([...cart, { course, selectedPackage }]);
    }
  };

  const removeFromCart = (courseId: string) => {
    setCart(cart.filter((item) => item.course.id !== courseId));
  };

  const handleCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = () => {
    setCart([]);
    setShowCheckout(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-black">
      <Navbar cartCount={cart.length} onCartClick={() => setShowCart(true)} />
      <Hero />
      <BenefitsSection />

      <div className="bg-gradient-to-br from-gray-900 via-blue-950 to-black py-24 border-t border-blue-900/30" id="courses">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Choose your path
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Pick the business model that fits your skills and lifestyle. All courses include lifetime access and free updates.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              <p className="mt-4 text-gray-300">Loading courses...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onAddToCart={addToCart}
                  onViewPackage={(course, packageName) => {
                    setSelectedCourse(course);
                    setSelectedPackage(packageName);
                  }}
                  onComparePackages={(course) => {
                    setSelectedCourse(course);
                    setShowCompare(true);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <FAQ />

      {selectedCourse && selectedPackage && !showCompare && (
        <PackageModal
          course={selectedCourse}
          packageName={selectedPackage}
          onClose={() => {
            setSelectedCourse(null);
            setSelectedPackage(null);
          }}
          onAddToCart={addToCart}
        />
      )}

      {selectedCourse && showCompare && (
        <CompareModal
          course={selectedCourse}
          onClose={() => {
            setSelectedCourse(null);
            setShowCompare(false);
          }}
          onAddToCart={addToCart}
        />
      )}

      {showCart && (
        <Cart
          items={cart}
          onClose={() => setShowCart(false)}
          onRemoveItem={removeFromCart}
          onCheckout={handleCheckout}
        />
      )}

      {showCheckout && (
        <CheckoutModal
          items={cart}
          onClose={() => setShowCheckout(false)}
          onSuccess={handleCheckoutSuccess}
        />
      )}
    </div>
  );
}

export default App;
