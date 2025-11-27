import { Clock, DollarSign, TrendingUp, Users } from 'lucide-react';

export function BenefitsSection() {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-950 to-black py-24 border-b border-blue-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why our students succeed
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            These courses are built by people who've actually done it. No gurus, no BS.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-500/20 rounded-xl mb-4 border border-blue-500/30">
              <Clock className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">5-8 weeks</h3>
            <p className="text-gray-300">
              Average time to launch your first campaign and start seeing results
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-500/20 rounded-xl mb-4 border border-blue-500/30">
              <DollarSign className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">$500-$1,500</h3>
            <p className="text-gray-300">
              Three pricing tiers. Most students make it back within 60 days
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-500/20 rounded-xl mb-4 border border-blue-500/30">
              <TrendingUp className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Scale to $10K+</h3>
            <p className="text-gray-300">
              Learn the systems to go from first sale to consistent monthly income
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-500/20 rounded-xl mb-4 border border-blue-500/30">
              <Users className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Lifetime access</h3>
            <p className="text-gray-300">
              All updates, new modules, and private community access included
            </p>
          </div>
        </div>

        <div className="bg-blue-950/50 rounded-2xl p-8 md:p-12 border border-blue-900/30 backdrop-blur-sm">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              Here's what you need to know
            </h3>
            <div className="space-y-5 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <p className="text-gray-300">
                  <strong className="text-white">You don't need experience.</strong> These courses assume you're starting from zero and walk you through every step.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <p className="text-gray-300">
                  <strong className="text-white">You'll need 5-10 hours per week.</strong> This isn't passive. You'll put in work upfront to build something that pays you later.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <p className="text-gray-300">
                  <strong className="text-white">Budget $500-$2,000 to get started.</strong> For ads, tools, and inventory (varies by business model).
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <p className="text-gray-300">
                  <strong className="text-white">Results vary.</strong> Some hit $10K/month in 3 months. Others take 6-12. Depends on your effort and market conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
