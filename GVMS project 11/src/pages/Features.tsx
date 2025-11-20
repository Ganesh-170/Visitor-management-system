import React from 'react';
import { 
  Shield, 
  Clock, 
  Users, 
  Bell, 
  BarChart, 
  Tag, 
  Lock, 
  Smartphone, 
  Map, 
  CheckSquare 
} from 'lucide-react';

const Features: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Features</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Discover the powerful capabilities of the GITAM Visitor Management System
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Smartphone className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">NFC-Based Check-In</h3>
              <p className="text-gray-600">
                Our system utilizes NFC technology for quick, contactless check-ins. Visitors simply tap their ID cards or smartphones to register their arrival, eliminating paperwork and reducing wait times.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Map className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-Time Tracking</h3>
              <p className="text-gray-600">
                Monitor visitor locations throughout the campus in real-time. The system provides accurate information about where visitors are, ensuring better security and resource management.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Security Monitoring</h3>
              <p className="text-gray-600">
                Enhanced security through continuous monitoring of visitor activity. The system flags unauthorized access attempts and provides alerts for security personnel to investigate.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Tag className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Visitor Categorization</h3>
              <p className="text-gray-600">
                Classify visitors based on their purpose (parents, vendors, guests, etc.), allowing for customized experiences and appropriate security protocols for each visitor type.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Lock className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Privacy Protection</h3>
              <p className="text-gray-600">
                Secure handling of visitor data with robust encryption and privacy controls. The system ensures compliance with data protection regulations while maintaining security.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Bell className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Automated Notifications</h3>
              <p className="text-gray-600">
                Instant alerts notify hosts when their visitors arrive. Email and SMS notifications ensure timely awareness and improve the overall visitor experience.
              </p>
            </div>

            {/* Feature 7 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Efficient Check-Out</h3>
              <p className="text-gray-600">
                Streamlined check-out process that automatically records departure times. This provides accurate visit duration data and ensures all visitors are properly accounted for.
              </p>
            </div>

            {/* Feature 8 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <BarChart className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Comprehensive Reporting</h3>
              <p className="text-gray-600">
                Detailed analytics and reports on visitor patterns, peak hours, and campus traffic. These insights help optimize staffing and resource allocation.
              </p>
            </div>

            {/* Feature 9 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <CheckSquare className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Pre-Registration</h3>
              <p className="text-gray-600">
                Allow hosts to pre-register expected visitors, streamlining the check-in process. Visitors receive QR codes in advance for even faster processing upon arrival.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose GITAM VMS?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              See how our system compares to traditional visitor management methods
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-lg">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="py-3 px-4 text-left">Features</th>
                  <th className="py-3 px-4 text-center">GITAM VMS</th>
                  <th className="py-3 px-4 text-center">Traditional Methods</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3 px-4 font-medium">Check-in Time</td>
                  <td className="py-3 px-4 text-center text-green-600 font-medium">Under 30 seconds</td>
                  <td className="py-3 px-4 text-center text-red-600 font-medium">3-5 minutes</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Real-time Tracking</td>
                  <td className="py-3 px-4 text-center text-green-600 font-medium">Yes</td>
                  <td className="py-3 px-4 text-center text-red-600 font-medium">No</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Automated Notifications</td>
                  <td className="py-3 px-4 text-center text-green-600 font-medium">Yes</td>
                  <td className="py-3 px-4 text-center text-red-600 font-medium">No</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Data Security</td>
                  <td className="py-3 px-4 text-center text-green-600 font-medium">High (Encrypted)</td>
                  <td className="py-3 px-4 text-center text-red-600 font-medium">Low (Paper-based)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Reporting & Analytics</td>
                  <td className="py-3 px-4 text-center text-green-600 font-medium">Comprehensive</td>
                  <td className="py-3 px-4 text-center text-red-600 font-medium">Limited/Manual</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Visitor Experience</td>
                  <td className="py-3 px-4 text-center text-green-600 font-medium">Professional & Efficient</td>
                  <td className="py-3 px-4 text-center text-red-600 font-medium">Often Cumbersome</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-lg p-8 shadow-md">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            </div>
            <div className="max-w-3xl mx-auto">
              <blockquote className="text-lg text-gray-700 italic text-center">
                "The GITAM Visitor Management System has transformed how we handle campus visitors. The security team now has real-time visibility, and our visitors enjoy a much smoother check-in process. It's been a game-changer for campus security and efficiency."
              </blockquote>
              <div className="mt-6 text-center">
                <p className="font-semibold text-gray-900">Dr. Ramesh Kumar</p>
                <p className="text-gray-600">Chief Security Officer, GITAM University</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;