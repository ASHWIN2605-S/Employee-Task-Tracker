import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Support = () => {
  const handleContactClick = () => {
    // Mock the onClick for now
    alert('Connecting to support...');
  };

  const contactOptions = [
    {
      icon: <Phone size={24} />,
      title: "Phone",
      value: "+91 98765 43210"
    },
    {
      icon: <Mail size={24} />,
      title: "Email",
      value: "support@tasktracker.com"
    },
    {
      icon: <MapPin size={24} />,
      title: "Address",
      value: "Task Tracker Pvt Ltd \n Chennai, Tamil Nadu, India"
    },
    {
      icon: <Clock size={24} />,
      title: "Working Hours",
      value: "Mon – Fri: 9 AM – 6 PM \n Sat: 10 AM – 2 PM \n Sun: Closed"
    }
  ];

  return (
    <div className="flex items-center justify-center min-h-[80vh] p-4 sm:p-6">
      <div className="bg-slate-800 border border-slate-700/50 rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-lg mx-auto">
        <header>
          <h1 className="text-white text-2xl font-bold">Get in Touch</h1>
          <p className="text-slate-400 text-sm mt-1 mb-8">Our support team is here to help you.</p>
        </header>

        <div className="flex flex-col gap-6">
          {contactOptions.map((item, index) => (
            <div key={index} className="flex items-start gap-3 sm:gap-4">
              <div className="bg-slate-900 border border-slate-700 text-blue-400 p-2.5 sm:p-3 rounded-xl shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="text-slate-100 font-semibold mb-1">{item.title}</h3>
                <p className="text-slate-400 text-sm whitespace-pre-line leading-relaxed">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-700 mt-6 pt-6 sm:mt-8 sm:pt-8">
          <button 
            onClick={handleContactClick}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl shadow-lg transition-all hover:-translate-y-0.5"
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default Support;
