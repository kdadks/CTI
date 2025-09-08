import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Shield, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-red-700 rounded-lg p-2">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Cancer Trials Ireland</h3>
                <p className="text-sm text-slate-400">All Ireland Cooperative Oncology Research Group</p>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Advancing cancer care through innovative clinical research, connecting patients with life-saving treatments across Ireland.
            </p>
            <div className="flex items-center space-x-2 text-slate-400">
              <Shield className="h-4 w-4" />
              <span className="text-xs">GDPR & HIPAA Compliant</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/trials" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  Find Clinical Trials
                </Link>
              </li>
              <li>
                <Link to="/patient-portal" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  Patient Portal
                </Link>
              </li>
              <li>
                <Link to="/professional-portal" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  Healthcare Professionals
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  Research Publications
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  Clinical Trial Education
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  Patient Support
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors duration-200 text-sm">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-red-400 flex-shrink-0" />
                <div className="text-sm text-slate-300">
                  <p>Cancer Trials Ireland</p>
                  <p>Dublin, Ireland</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-red-400 flex-shrink-0" />
                <span className="text-sm text-slate-300">+353 1 XXX XXXX</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-red-400 flex-shrink-0" />
                <span className="text-sm text-slate-300">info@cancertrialsireland.ie</span>
              </div>
              <div className="flex items-center space-x-3">
                <Globe className="h-4 w-4 text-red-400 flex-shrink-0" />
                <span className="text-sm text-slate-300">24/7 Support Available</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © 2025 Cancer Trials Ireland. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span className="text-xs text-slate-500">Regulated by HPRA</span>
              <span className="text-xs text-slate-500">GDPR Compliant</span>
              <span className="text-xs text-slate-500">ISO 27001 Certified</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;