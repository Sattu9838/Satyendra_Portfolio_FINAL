
import React from 'react';
import { ExternalLink, TrendingUp, Users, Clock } from 'lucide-react';

const projects = [
  {
    title: "YouTube Trading Channel Optimization",
    category: "Product Growth",
    description: "Built and scaled a trading channel from 0 to 2.4K+ subscribers in 90 days using data-driven content strategy.",
    metrics: [
      { label: "Completion Rate", value: "45%", icon: <TrendingUp size={16}/> },
      { label: "Retention", value: "28%", icon: <Users size={16}/> },
      { label: "Views", value: "1.7L+", icon: <Clock size={16}/> }
    ],
    image: "https://api.backlinko.com/app/uploads/2020/04/grow-youtube-channel.png",
    color: "blue"
  },
  {
    title: "ML Site Suitability Prediction",
    category: "Product Discovery",
    description: "Developed a robust ML model using Random Forest to predict renewable energy generation sites for high-yield ROI.",
    metrics: [
      { label: "Support Reduction", value: "60%", icon: <TrendingUp size={16}/> },
      { label: "Hours Saved", value: "4h", icon: <Clock size={16}/> },
      { label: "Satisf. Score", value: "92%", icon: <Users size={16}/> }
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2026",
    color: "emerald"
  },
  {
    title: "Credit Risk Capital Optimizer",
    category: "Technical Product",
    description: "AI-driven Basel III optimizer for RWA minimization using predictive probability-of-default models.",
    metrics: [
      { label: "Decision Taking Speed", value: "3x", icon: <TrendingUp size={16}/> },
      { label: "Alignment", value: "85%", icon: <Users size={16}/> },
      { label: "Metric Growth", value: "40%", icon: <TrendingUp size={16}/> }
    ],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2070",
    color: "purple"
  }
];

const Projects: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Featured Projects</h2>
        <div className="w-24 h-1.5 bg-blue-600 rounded-full mx-auto mb-6"></div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          A selection of product management projects showcasing problem-solving, data analysis, and measurable impact.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="relative h-56 overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 left-4">
                <span className="px-4 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-full shadow-lg">
                  {project.category}
                </span>
              </div>
            </div>
            
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-8 line-clamp-2">
                {project.description}
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-8">
                {project.metrics.map((metric, mIdx) => (
                  <div key={mIdx} className="text-center">
                    <p className={`text-xl font-bold text-${project.color}-600`}>{metric.value}</p>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-1">{metric.label}</p>
                  </div>
                ))}
              </div>
              
              <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-blue-50 text-blue-600 font-bold rounded-xl group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                View Case Study <ExternalLink size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
