import React from 'react';
import { Heart, Users, User, Award, Globe, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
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
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
