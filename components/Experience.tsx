
import React from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const experiences = [
  {
    role: "Associate Product Manager Intern",
    company: "AKAI SPACE",
    location: "Remote",
    period: "May 2025 - Jul 2025",
    type: "Internship",
    bullets: [
      "Conducted stakeholder sessions to translate business needs into technical PRDs and KPIs, boosting cross-team visibility.",
      "Developed process flow diagrams and models that reduced time-to-market for new initiatives by 9%.",
      "Prepared dashboards enabling leadership to track GTM metrics, improving decision-making across four core business functions."
    ]
  },
  {
    role: "Product Growth Intern",
    company: "SwapSo.io",
    location: "Hybrid",
    period: "May 2024 - Jul 2024",
    type: "Internship",
    bullets: [
      "Spearheaded targeted marketing campaigns resulting in a 40% increase in social engagement within 3 months.",
      "Built strategic partnerships with 5+ leading universities, expanding brand presence and community reach.",
      "Managed a blockchain community of 5K+ active members, focusing on user retention and community-driven growth."
    ]
  },
  {
    role: "Infrastructure Coordinator",
    company: "Techfest, IIT Bombay",
    location: "Mumbai, India",
    period: "Aug 2023 - Jan 2024",
    type: "Leadership",
    bullets: [
      "Managed Asia's largest Science and Tech festival with a budget of INR 87 Million+ and 1,80,000+ attendees.",
      "Built partnerships with 50+ colleges, generating 11.5K+ ambassadors globally.",
      "Led educational outreach initiatives including successful robotics workshops across various Indian cities."
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Work Experience</h2>
        <div className="w-24 h-1.5 bg-blue-600 rounded-full mx-auto mb-6"></div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Hands-on product management experience from internships at leading tech startups and large-scale organizational leadership roles.
        </p>
      </div>

      <div className="relative border-l-2 border-gray-100 ml-3 md:ml-6 space-y-12">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-8 group">
            <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center ring-4 ring-white group-hover:scale-110 transition-transform">
              <Briefcase size={14} className="text-white" />
            </div>
            
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all relative">
              <div className="absolute top-8 right-8 px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full uppercase tracking-wider">
                {exp.type}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{exp.role}</h3>
              <p className="text-blue-600 font-bold text-lg mb-4">{exp.company}</p>
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} />
                  {exp.location}
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {exp.period}
                </div>
              </div>
              
              <ul className="space-y-3">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-600 leading-relaxed">
                    <span className="text-blue-600 mt-1.5 font-bold">•</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
