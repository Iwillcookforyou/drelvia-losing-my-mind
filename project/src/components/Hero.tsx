export function Hero() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#courses');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-blue-950 to-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="mb-6">
            <span className="inline-block px-4 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-sm font-medium border border-blue-500/20">
              Over 10,000 students enrolled
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Build a real business that makes money while you sleep
          </h1>

          <p className="text-xl text-gray-300 mb-4 leading-relaxed">
            Most people waste years trying to figure it out alone. Our courses give you the exact playbooks used to build 6 and 7-figure businesses.
          </p>

          <p className="text-lg text-gray-400 mb-10">
            No fluff. No theory. Just step-by-step systems that actually work in 2025.
          </p>

          <a
            href="#courses"
            onClick={handleSmoothScroll}
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
          >
            Browse Courses
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-900/50 to-transparent"></div>
    </div>
  );
}
