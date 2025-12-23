
import React from 'react';
import { Target, Users, Zap, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 inline-block relative">
              About Me
              <div className="absolute -bottom-2 left-0 w-24 h-1.5 bg-blue-600 rounded-full"></div>
            </h2>
          </div>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            I'm a passionate about PM roles with hands-on experience from my <span className="font-semibold text-blue-600 underline decoration-2 underline-offset-4"> Business Analyst internship at AKAI SPACE</span>. My journey in product management combines analytical thinking with user empathy to create solutions that matter.
          </p>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            I thrive at the intersection of technology, business, and user experience. Whether it's conducting user research, analyzing user's pain point, and working with engineering teams to deliver features, I'm committed to building products that users love and businesses value.
          </p>

          <div className="space-y-6 pt-4">
            <h3 className="text-xl font-bold text-gray-900">Certifications</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <Award size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">Bloomberg Market Concepts</p>
                  <p className="text-gray-500 text-xs">Equities, Forex, and Analytics [2025]</p>
                  
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <Award size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">NSE Technical Analysis Certified</p>
                  <p className="text-gray-500 text-xs">Market Structure and Derivatives [2025]</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all border-l-4 border-l-blue-600">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Product Focus</h3>
            </div>
            <p className="text-gray-600">Data-driven approach to building products that solve real user problems through evidence-based discovery.</p>
          </div>

          <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all border-l-4 border-l-purple-600">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Collaboration</h3>
            </div>
            <p className="text-gray-600">Experience working with cross-functional teams of engineers, designers, and stakeholders to deliver results.</p>
          </div>

          <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all border-l-4 border-l-green-600">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-green-50 rounded-xl text-green-600">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Results Oriented</h3>
            </div>
            <p className="text-gray-600">Track record of delivering measurable impact on key product metrics and GTM execution efficiency.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
