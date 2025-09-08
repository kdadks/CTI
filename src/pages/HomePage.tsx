import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Users, Award, Clock, ArrowRight, Heart, Shield, Globe, CheckCircle, Star } from 'lucide-react';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: Search,
      title: 'Advanced Trial Discovery',
      description: 'AI-powered matching system helps patients find the most suitable clinical trials based on their specific condition and profile.',
      color: 'bg-primary-500'
    },
    {
      icon: Users,
      title: 'Expert Care Team',
      description: 'Connect directly with experienced trial coordinators and healthcare professionals throughout your journey.',
      color: 'bg-success-500'
    },
    {
      icon: Award,
      title: 'Cutting-Edge Research',
      description: 'Access to the latest breakthrough treatments and innovative therapies not yet available to the general public.',
      color: 'bg-accent-500'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock assistance through our AI chatbot and dedicated support team for all your questions.',
      color: 'bg-secondary-500'
    }
  ];

  const stats = [
    { number: '500+', label: 'Active Clinical Trials', icon: Heart },
    { number: '10,000+', label: 'Patients Helped', icon: Users },
    { number: '50+', label: 'Partner Institutions', icon: Globe },
    { number: '99.9%', label: 'Platform Uptime', icon: Shield }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Breast Cancer Survivor',
      content: 'The platform made finding the right clinical trial so much easier. The support team was incredible throughout my entire journey.',
      rating: 5
    },
    {
      name: 'Dr. Michael O\'Brien',
      role: 'Principal Investigator',
      content: 'As a researcher, this platform has streamlined our patient enrollment process significantly. The data management tools are excellent.',
      rating: 5
    },
    {
      name: 'Mary Walsh',
      role: 'Patient Caregiver',
      content: 'The educational resources helped us understand the clinical trial process. We felt informed and supported every step of the way.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gray-100 text-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-white opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-100/80 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-100 border border-red-200">
                  <Heart className="h-4 w-4 text-red-600 mr-2" />
                  <span className="text-sm font-medium text-red-700">Advancing Cancer Care Through Research</span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-gray-900">
                  Find Hope in 
                  <span className="text-red-700 block">Clinical Trials</span>
                </h1>
                
                <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-2xl">
                  Connect with cutting-edge cancer research and innovative treatments. Our AI-powered platform matches you with clinical trials that could change your life.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/trials"
                  className="inline-flex items-center justify-center px-8 py-4 bg-red-700 text-white font-semibold rounded-lg hover:bg-red-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group"
                >
                  <Search className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
                  Find Clinical Trials
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-400 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300 group"
                >
                  Learn More
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">500+</div>
                  <div className="text-sm text-gray-600">Active Trials</div>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">10K+</div>
                  <div className="text-sm text-gray-600">Patients Helped</div>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">99.9%</div>
                  <div className="text-sm text-gray-600">Uptime</div>
                </div>
              </div>
            </div>

            <div className="relative lg:block hidden">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-gray-700 font-medium">AI Matching in Progress...</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-gray-800 font-medium">Trial Match Found</span>
                      </div>
                      <p className="text-gray-600 text-sm">Phase II Immunotherapy Trial - 85% compatibility</p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-2">
                        <Clock className="h-5 w-5 text-blue-500" />
                        <span className="text-gray-800 font-medium">Enrollment Open</span>
                      </div>
                      <p className="text-gray-600 text-sm">Next screening: Available this week</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 group-hover:bg-blue-200 transition-colors duration-300">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">{stat.number}</div>
                  <div className="text-slate-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Why Choose Cancer Trials Ireland?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We combine cutting-edge technology with compassionate care to provide the best possible clinical trial experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
                  <div className="flex items-start space-x-4">
                    <div className={`${feature.color} rounded-lg p-3 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Simple Steps to Get Started
            </h2>
            <p className="text-xl text-slate-600">
              Our streamlined process makes finding and joining clinical trials easier than ever.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Create Your Profile',
                description: 'Securely share your medical information and treatment history to help us find the best matches.',
                icon: Users
              },
              {
                step: '02',
                title: 'AI-Powered Matching',
                description: 'Our intelligent system analyzes thousands of trials to find the most suitable options for you.',
                icon: Search
              },
              {
                step: '03',
                title: 'Connect & Enroll',
                description: 'Speak with our trial coordinators and begin your journey toward innovative treatment.',
                icon: Heart
              }
            ].map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="relative mb-8">
                    <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-700 transition-colors duration-300">
                      <IconComponent className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600">{step.step}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Stories of Hope and Healing
            </h2>
            <p className="text-xl text-slate-600">
              Hear from patients and professionals who have experienced the difference clinical trials can make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-slate-700 mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </blockquote>
                <div className="border-t border-slate-200 pt-4">
                  <div className="font-semibold text-slate-900">{testimonial.name}</div>
                  <div className="text-slate-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Explore Your Options?
          </h2>
          <p className="text-xl text-red-100 mb-8 leading-relaxed">
            Take the first step toward innovative cancer treatment. Our team is here to guide you through every step of the process.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/trials"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-all duration-300 transform hover:scale-105 shadow-lg group"
            >
              <Search className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
              Browse Clinical Trials
              <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-red-300 text-red-100 font-semibold rounded-lg hover:bg-red-600 transition-all duration-300 group"
            >
              Contact Our Team
              <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;