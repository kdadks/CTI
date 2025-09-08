import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, User, Building, MessageSquare } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+353 1 234 5678', '+353 1 234 5679 (Emergency)'],
      subtitle: 'Mon-Fri: 9:00 AM - 6:00 PM'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@cancertrialsireland.ie', 'trials@cancertrialsireland.ie'],
      subtitle: 'Response within 24 hours'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: ['Cancer Trials Ireland', 'Dublin 2, Ireland'],
      subtitle: 'Visitor appointments available'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 2:00 PM'],
      subtitle: '24/7 emergency support'
    }
  ];

  const departments = [
    {
      name: 'Patient Services',
      description: 'Information about clinical trials, enrollment, and patient support',
      phone: '+353 1 234 5680',
      email: 'patients@cancertrialsireland.ie'
    },
    {
      name: 'Healthcare Professionals',
      description: 'Trial collaboration, research partnerships, and professional resources',
      phone: '+353 1 234 5681',
      email: 'professionals@cancertrialsireland.ie'
    },
    {
      name: 'Research Coordination',
      description: 'Trial protocols, regulatory compliance, and research administration',
      phone: '+353 1 234 5682',
      email: 'research@cancertrialsireland.ie'
    },
    {
      name: 'Technical Support',
      description: 'Platform assistance, account issues, and technical questions',
      phone: '+353 1 234 5683',
      email: 'support@cancertrialsireland.ie'
    }
  ];

  const faqs = [
    {
      question: 'How do I find clinical trials that might be right for me?',
      answer: 'Use our advanced search feature to filter trials by cancer type, location, and eligibility criteria. Our AI-powered matching system can also suggest suitable trials based on your profile.'
    },
    {
      question: 'What should I expect during a clinical trial?',
      answer: 'Clinical trials involve regular monitoring, assessments, and follow-ups. Our team will guide you through each step and ensure you understand what to expect throughout the process.'
    },
    {
      question: 'Are clinical trials free to participate in?',
      answer: 'Most clinical trials cover the cost of the investigational treatment and trial-related care. Some trials may also provide compensation for time and travel expenses.'
    },
    {
      question: 'How do I know if a clinical trial is safe?',
      answer: 'All our trials are reviewed and approved by ethics committees and regulatory authorities. We follow strict safety protocols and continuously monitor participant wellbeing.'
    }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Message Sent Successfully!</h2>
          <p className="text-slate-600 mb-6">
            Thank you for contacting us. We'll get back to you within 24 hours.
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                category: 'general',
                message: ''
              });
            }}
            className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition-colors duration-200"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-700 via-red-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-red-100 max-w-3xl mx-auto leading-relaxed">
            We're here to help you navigate clinical trials and cancer research. 
            Get in touch with our expert team for personalized assistance.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Send us a Message</h2>
                <p className="text-slate-600">
                  Fill out the form below and our team will get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
                      placeholder="+353 1 234 5678"
                    />
                  </div>

                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-2">
                      Inquiry Type *
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="patient">Patient Support</option>
                      <option value="trial">Trial Information</option>
                      <option value="professional">Healthcare Professional</option>
                      <option value="partnership">Research Partnership</option>
                      <option value="technical">Technical Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
                    placeholder="Brief description of your inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors duration-200"
                    placeholder="Please provide details about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-700 text-white font-semibold py-3 px-6 rounded-lg hover:bg-red-800 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">{info.title}</h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-slate-700 text-sm">{detail}</p>
                        ))}
                        <p className="text-slate-500 text-xs mt-1">{info.subtitle}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Phone className="h-5 w-5 text-red-600" />
                </div>
                <h3 className="font-semibold text-red-900">24/7 Emergency Support</h3>
              </div>
              <p className="text-red-800 text-sm mb-3">
                For urgent medical concerns related to ongoing clinical trials:
              </p>
              <p className="font-semibold text-red-900">+353 1 234 5679</p>
              <p className="text-red-700 text-xs mt-2">
                Available around the clock for trial participants
              </p>
            </div>
          </div>
        </div>

        {/* Departments */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Specialized Departments</h2>
            <p className="text-xl text-slate-600">
              Connect directly with the right team for your specific needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map((dept, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {index === 0 && <User className="h-6 w-6 text-primary-600" />}
                      {index === 1 && <Building className="h-6 w-6 text-primary-600" />}
                      {index === 2 && <MessageSquare className="h-6 w-6 text-primary-600" />}
                      {index === 3 && <Phone className="h-6 w-6 text-primary-600" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 mb-2">{dept.name}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{dept.description}</p>
                    </div>
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <div className="flex flex-col space-y-2 text-sm">
                    <div className="flex items-center text-slate-600">
                      <Phone className="h-4 w-4 mr-2 text-slate-400" />
                      <span>{dept.phone}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <Mail className="h-4 w-4 mr-2 text-slate-400" />
                      <span>{dept.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-slate-600">
              Quick answers to common questions
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 divide-y divide-slate-200">
            {faqs.map((faq, index) => (
              <div key={index} className="p-6">
                <h3 className="font-semibold text-slate-900 mb-3">{faq.question}</h3>
                <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-slate-600 mb-4">Can't find what you're looking for?</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200 space-x-2"
            >
              <MessageSquare className="h-5 w-5" />
              <span>Ask a Question</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;