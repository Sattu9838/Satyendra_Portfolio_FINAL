
import React from 'react';

const skillCategories = [
  {
    title: "Product Management",
    skills: ["Product Strategy", "Roadmap Planning", "User Research", "A/B Testing", "Feature Prioritization", "Stakeholder Management", "Agile/Scrum", "PRD Writing"]
  },
  {
    title: "Analytics & Data",
    skills: ["SQL", "Python", "Google Analytics", "Mixpanel", "Amplitude", "Tableau", "Excel/Sheets", "Data Visualization"]
  },
  {
    title: "Tools & Platforms",
    skills: ["Figma", "Jira", "Confluence", "Miro", "Productboard", "Slack", "Notion", "Asana"]
  },
  {
    title: "Frameworks & Methods",
    skills: ["RICE Framework", "Jobs-to-be-Done", "OKRs", "Design Thinking", "Lean Startup", "Customer Journey Mapping"]
  }
];

const Skills: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Skills & Expertise</h2>
        <div className="w-24 h-1.5 bg-blue-600 rounded-full mx-auto mb-6"></div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          A comprehensive toolkit for modern product management, from strategy to execution.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{category.title}</h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx} 
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
                    ${index === 0 ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' : 
                      index === 1 ? 'bg-cyan-50 text-cyan-600 hover:bg-cyan-100' :
                      index === 2 ? 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100' :
                      'bg-purple-50 text-purple-600 hover:bg-purple-100'}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
