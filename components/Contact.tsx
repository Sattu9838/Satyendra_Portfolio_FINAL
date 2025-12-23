import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await fetch('https://script.google.com/macros/s/AKfycbz3oGngArfltoxwXOz9_HgtSOnjBlfjElEwJXC5SLJYS_WllGG0owuJQBjI9wEe5N0yZg/exec', {
        method: 'POST',
        body: JSON.stringify(formData),
      });

      alert('Message sent successfully!');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Let's Connect
        </h2>
        <div className="w-24 h-1.5 bg-blue-600 rounded-full mx-auto mb-6"></div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          I'm currently seeking Product Manager opportunities. Let's discuss how I can contribute to your team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* LEFT SECTION */}
        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-2">
            Get in Touch
          </h3>
          <p className="text-gray-600 text-lg">
            Feel free to reach out for opportunities, collaborations, or just to chat about product management!
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-6 p-6 bg-gray-50 rounded-2xl border border-gray-100 transition-transform hover:translate-x-2">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                  Email
                </p>
                <p className="text-lg font-bold text-gray-900">
                  satyendravishwakarma529@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 p-6 bg-gray-50 rounded-2xl border border-gray-100 transition-transform hover:translate-x-2">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                  Phone
                </p>
                <p className="text-lg font-bold text-gray-900">
                  +91 98386 96307
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 p-6 bg-gray-50 rounded-2xl border border-gray-100 transition-transform hover:translate-x-2">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                  Location
                </p>
                <p className="text-lg font-bold text-gray-900">
                  Mumbai, India
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
              Connect with me on:
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/satyendra-iitb/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://github.com/Sattu9838"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-800 text-white rounded-xl hover:bg-slate-900 transition-all hover:scale-110"
              >
                <Github size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/50 space-y-6"
        >
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Your message..."
              className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none resize-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 active:scale-95"
          >
            <Send size={20} /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
