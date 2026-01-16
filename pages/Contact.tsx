
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const addressQuery = encodeURIComponent("i3 Building, Cebu IT Park, Cebu City, Philippines");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;

  return (
    <div className="pt-20">
      <div className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Info Column */}
            <div className="lg:col-span-5">
              <h1 className="text-4xl font-bold text-slate-900 mb-8 italic">Consult With Us</h1>
              <p className="text-slate-600 mb-12 text-lg leading-relaxed">
                Our team of security experts and legal consultants is ready to discuss your unique challenges. Whether you require a full institutional audit or a specific cyber assessment, we are here to guide you.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-sm flex items-center justify-center text-white shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-widest mb-1">Office Location</h4>
                    <a 
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 text-sm leading-relaxed hover:text-blue-600 transition-colors block"
                    >
                      Suite 1724, service office, 17th floor, i3 Bldg,<br />
                      Cebu IT Park, Cebu City, Philippines
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-sm flex items-center justify-center text-white shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-widest mb-1">Inquiries</h4>
                    <a href="tel:09914507182" className="text-slate-600 text-sm hover:text-blue-600 transition-colors block">0991-450-7182</a>
                    <a href="tel:09363406610" className="text-slate-600 text-sm hover:text-blue-600 transition-colors block">0936-340-6610</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-900 rounded-sm flex items-center justify-center text-white shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-widest mb-1">Email</h4>
                    <a href="mailto:gacuslaw2022@gmail.com" className="text-slate-600 text-sm hover:text-blue-600 transition-colors block">
                      gacuslaw2022@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-16 p-8 bg-blue-50 border-l-4 border-blue-600 rounded-sm">
                <MessageSquare className="w-8 h-8 text-blue-600 mb-4" />
                <h4 className="font-bold text-blue-900 mb-2 italic">Direct Consultation</h4>
                <p className="text-blue-800 text-sm leading-relaxed">
                  To request a direct strategy session with Atty. Gregor U. Gacus for high-level institutional risk, please specify "Executive Strategy" in the subject line.
                </p>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 md:p-12 shadow-2xl rounded-sm">
                {submitted ? (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4 italic">Assessment Requested</h2>
                    <p className="text-slate-600">
                      Thank you for contacting Gacus Security Solutions. One of our consultants will reach out to you within 24 business hours.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-8 text-blue-600 font-bold hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                        <input 
                          required 
                          type="text" 
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
                        <input 
                          required 
                          type="email" 
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Company</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                          placeholder="Organization Name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Interest Area</label>
                        <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all">
                          <option>Physical Security Assessment</option>
                          <option>Cybersecurity Audit</option>
                          <option>Legal Compliance Consulting</option>
                          <option>Executive Strategy Session</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Message</label>
                      <textarea 
                        rows={5}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
                        placeholder="Briefly describe your security concerns or specific project needs..."
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-4 bg-blue-900 hover:bg-slate-900 text-white font-bold rounded-sm transition-all shadow-lg flex items-center justify-center"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Submit Assessment Request
                    </button>
                    
                    <p className="text-[10px] text-slate-400 text-center uppercase tracking-tighter">
                      By submitting this form, you agree to our privacy policy and professional non-disclosure protocols.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
