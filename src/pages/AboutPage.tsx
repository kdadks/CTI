import React from 'react';
import { Heart, Users, User, Award, Globe, Target, ArrowRight, Shield, Sparkles, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  const stats = [
    { number: '500+', label: 'Clinical Trials', icon: Heart },
    { number: '10,000+', label: 'Patients Helped', icon: Users },
    { number: '50+', label: 'Partner Institutions', icon: Globe },
    { number: '25+', label: 'Years of Excellence', icon: Award }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description: 'Every decision we make puts the patient first, ensuring compassionate, ethical, and effective care throughout the clinical trial journey.'
    },
    {
      icon: Target,
      title: 'Scientific Excellence',
      description: 'We maintain the highest standards of scientific rigor, conducting research that advances cancer treatment and improves patient outcomes.'
    },
    {
      icon: Users,
      title: 'Collaborative Partnership',
      description: 'We work closely with healthcare providers, researchers, and institutions across Ireland to accelerate cancer research.'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Our research contributes to worldwide efforts to combat cancer, sharing knowledge and best practices internationally.'
    }
  ];

  // Strategic Objectives from PRD
  const strategicObjectives = [
    {
      icon: Heart,
      title: 'Improve Patient Access',
      description: 'Streamline trial discovery and enrollment process to help patients find and participate in suitable clinical trials more easily.'
    },
    {
      icon: Target,
      title: 'Enhance User Experience',
      description: 'Create an intuitive, accessible interface that makes navigating complex clinical trial information straightforward for all users.'
    },
    {
      icon: Shield,
      title: 'Ensure Compliance',
      description: 'Meet and exceed EMEA Healthcare, GDPR, and HIPAA standards to protect patient data and maintain regulatory compliance.'
    },
    {
      icon: Sparkles,
      title: 'Modernize Technology',
      description: 'Implement AI-driven features and automation to match patients with trials and provide personalized support.'
    },
    {
      icon: BarChart3,
      title: 'Optimize Operations',
      description: 'Reduce administrative burden on staff through efficient digital workflows and intelligent automation.'
    }
  ];

  const milestones = [
    {
      year: '1999',
      title: 'Foundation',
      description: 'Cancer Trials Ireland was established as the All-Ireland Cooperative Oncology Research Group (ICORG).'
    },
    {
      year: '2005',
      title: 'First Major Trial',
      description: 'Launched our first multi-center Phase III clinical trial, establishing our reputation for excellence.'
    },
    {
      year: '2012',
      title: 'Digital Transformation',
      description: 'Implemented electronic data capture systems, revolutionizing how we conduct clinical research.'
    },
    {
      year: '2018',
      title: 'Expanded Network',
      description: 'Grew to include 50+ partner institutions across Ireland and international collaborations.'
    },
    {
      year: '2024',
      title: 'AI Integration',
      description: 'Launched AI-powered patient matching and trial optimization platform.'
    },
    {
      year: '2025',
      title: 'Modern Platform',
      description: 'Unveiled our new patient-centric digital platform with enhanced accessibility and features.'
    }
  ];

  // 2025 Modernization Roadmap
  const modernizationPhases = [
    {
      phase: 'Phase 1',
      title: 'Foundation',
      period: 'Q1-Q2 2025',
      description: 'Built cloud infrastructure, implemented security framework, and launched basic patient registration and trial search.'
    },
    {
      phase: 'Phase 2',
      title: 'Enhancement',
      period: 'Q2-Q3 2025',
      description: 'Deployed AI chatbot, enhanced search filtering, and achieved HIPAA compliance certification.'
    },
    {
      phase: 'Phase 3',
      title: 'Optimization',
      period: 'Q3 2025',
      description: 'Integrated advanced trial matching algorithms, predictive analytics, and automated communication systems.'
    },
    {
      phase: 'Phase 4',
      title: 'Launch & Iterate',
      period: 'Q4 2025',
      description: 'Full public launch with continuous monitoring and iterative improvements based on user feedback.'
    }
  ];


  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      specialization: 'Medical Oncology',
      experience: '20+ years',
      description: 'Leading clinical researcher specializing in immunotherapy and personalized cancer treatment.'
    },
    {
      name: 'Prof. Michael O\'Brien',
      role: 'Director of Research',
      specialization: 'Clinical Research',
      experience: '25+ years',
      description: 'Internationally recognized expert in clinical trial design and regulatory compliance.'
    },
    {
      name: 'Dr. Emma Walsh',
      role: 'Head of Patient Care',
      specialization: 'Patient Advocacy',
      experience: '15+ years',
      description: 'Passionate advocate for patient rights and improving the clinical trial experience.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-700 via-red-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              About Cancer Trials Ireland
            </h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto leading-relaxed">
              For over 25 years, we've been at the forefront of cancer research in Ireland, 
              connecting patients with life-saving treatments through innovative clinical trials.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="#strategic-objectives" className="inline-flex items-center justify-center px-5 py-3 bg-white text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-colors duration-200">
                View Strategic Objectives
              </a>
              <a href="#roadmap" className="inline-flex items-center justify-center px-5 py-3 border-2 border-red-300 text-red-100 font-semibold rounded-lg hover:bg-red-600 transition-colors duration-200">
                See 2025 Roadmap
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Our Mission
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-slate-700 leading-relaxed mb-8">
                To advance cancer care through innovative clinical research, providing patients 
                across Ireland with access to cutting-edge treatments while maintaining the 
                highest standards of scientific excellence and ethical practice.
              </p>
              <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
                <p className="text-lg text-red-900 italic">
                  "Every patient deserves access to the most advanced cancer treatments available. 
                  Our mission is to make that access a reality through rigorous research, 
                  compassionate care, and innovative technology."
                </p>
                <div className="mt-4 text-red-700 font-semibold">
                  — Cancer Trials Ireland Team
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Impact</h2>
            <p className="text-xl text-slate-600">Making a difference in cancer research across Ireland</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6 group-hover:bg-red-200 transition-colors duration-300">
                    <IconComponent className="h-10 w-10 text-red-600" />
                  </div>
                  <div className="text-4xl font-bold text-slate-900 mb-2">{stat.number}</div>
                  <div className="text-slate-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-slate-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
                  <div className="flex items-start space-x-6">
                    <div className="bg-red-100 rounded-lg p-4 group-hover:bg-red-200 transition-colors duration-300">
                      <IconComponent className="h-8 w-8 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Strategic Objectives (from PRD) */}
  <section id="strategic-objectives" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Strategic Objectives</h2>
            <p className="text-xl text-slate-600">Our focus areas driving the 2025 modernization</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {strategicObjectives.map((item, idx) => {
              const Icon = item.icon as React.ComponentType<{ className?: string }>;
              return (
                <div key={idx} className="bg-white rounded-2xl p-8 shadow hover:shadow-lg transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-red-100 mb-5">
                    <Icon className="h-7 w-7 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-slate-600">
              Milestones in advancing cancer research in Ireland
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-red-300"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <div className="text-2xl font-bold text-red-700 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3">{milestone.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modernization Roadmap (from PRD) */}
  <section id="roadmap" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">2025 Modernization Roadmap</h2>
            <p className="text-xl text-slate-600">Phase-wise plan to deliver a patient-centric, compliant platform</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modernizationPhases.map((phase, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:shadow-md transition-shadow">
                <div className="text-red-700 font-semibold uppercase tracking-wide mb-2">{phase.phase}</div>
                <div className="text-slate-900 text-lg font-semibold mb-1">{phase.title}</div>
                <div className="text-slate-500 text-sm mb-3">{phase.period}</div>
                <p className="text-slate-600 leading-relaxed">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Our Leadership Team
            </h2>
            <p className="text-xl text-slate-600">
              Dedicated professionals committed to advancing cancer care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-slate-50 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
                <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-700 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <User className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{member.name}</h3>
                <div className="text-red-600 font-medium mb-1">{member.role}</div>
                <div className="text-slate-500 text-sm mb-2">{member.specialization} • {member.experience}</div>
                <p className="text-slate-600 leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Join Us in the Fight Against Cancer
          </h2>
          <p className="text-xl text-red-100 mb-8 leading-relaxed">
            Whether you're a patient seeking innovative treatments, a healthcare professional interested in collaboration, 
            or a researcher looking to advance cancer care, we're here to support your journey.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/trials"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-all duration-300 transform hover:scale-105 shadow-lg group"
            >
              Find Clinical Trials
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

export default AboutPage;