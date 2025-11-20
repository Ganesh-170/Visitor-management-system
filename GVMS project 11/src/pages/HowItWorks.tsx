import React from 'react';
import { Link } from 'react-router-dom';
import { 
  UserPlus, 
  Smartphone, 
  Map, 
  LogOut, 
  Bell, 
  CheckCircle 
} from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">How It Works</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            A step-by-step guide to the GITAM Visitor Management System
          </p>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-blue-200"></div>
            
            {/* Step 1 */}
            <div className="relative mb-16">
              <div className="md:flex items-center">
                <div className="md:w-1/2 md:pr-8 mb-8 md:mb-0">
                  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">1. Visitor Registration</h3>
                    <p className="text-gray-600 mb-4">
                      Visitors can register in advance through our online portal or upon arrival at the campus. Registration includes providing basic information such as name, contact details, purpose of visit, and host details.
                    </p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Pre-registration available for expected visitors</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Quick registration kiosks at entry points</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>ID verification for enhanced security</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="hidden md:flex items-center justify-center w-full md:w-auto">
                  <div className="bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg z-10">
                    <UserPlus className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-8 md:text-right">
                  <div className="md:hidden bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg mb-4 mx-auto">
                    <UserPlus className="h-6 w-6 text-white" />
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                    alt="Visitor Registration" 
                    className="rounded-lg shadow-md w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="relative mb-16">
              <div className="md:flex items-center">
                <div className="md:w-1/2 md:pr-8 mb-8 md:mb-0 md:order-2">
                  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">2. Check-In Process</h3>
                    <p className="text-gray-600 mb-4">
                      Upon arrival, visitors complete the check-in process using our NFC-enabled system. They receive a visitor badge with an embedded NFC chip that allows access to authorized areas only.
                    </p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Contactless NFC check-in takes seconds</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Automatic host notification upon check-in</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Digital or physical visitor badges issued</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="hidden md:flex items-center justify-center w-full md:w-auto">
                  <div className="bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg z-10">
                    <Smartphone className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-8 md:order-1">
                  <div className="md:hidden bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg mb-4 mx-auto">
                    <Smartphone className="h-6 w-6 text-white" />
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1560264280-88b68371db39?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                    alt="Check-In Process" 
                    className="rounded-lg shadow-md w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="relative mb-16">
              <div className="md:flex items-center">
                <div className="md:w-1/2 md:pr-8 mb-8 md:mb-0">
                  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">3. Real-Time Tracking</h3>
                    <p className="text-gray-600 mb-4">
                      During their visit, the system tracks visitor movements through NFC checkpoints located throughout the campus. This ensures security while providing valuable data on visitor flow.
                    </p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Privacy-respecting location tracking</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Security alerts for unauthorized access attempts</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Dashboard view for security personnel</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="hidden md:flex items-center justify-center w-full md:w-auto">
                  <div className="bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg z-10">
                    <Map className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-8 md:text-right">
                  <div className="md:hidden bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg mb-4 mx-auto">
                    <Map className="h-6 w-6 text-white" />
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                    alt="Real-Time Tracking" 
                    className="rounded-lg shadow-md w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Step 4 */}
            <div className="relative mb-16">
              <div className="md:flex items-center">
                <div className="md:w-1/2 md:pr-8 mb-8 md:mb-0 md:order-2">
                  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">4. Host Notifications</h3>
                    <p className="text-gray-600 mb-4">
                      The system automatically notifies hosts when their visitors arrive. Hosts receive instant alerts via email or SMS, ensuring they're prepared to meet their guests promptly.
                    </p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Instant email and SMS notifications</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Visitor details included in notifications</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Optional calendar integration</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="hidden md:flex items-center justify-center w-full md:w-auto">
                  <div className="bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg z-10">
                    <Bell className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-8 md:order-1">
                  <div className="md:hidden bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg mb-4 mx-auto">
                    <Bell className="h-6 w-6 text-white" />
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                    alt="Host Notifications" 
                    className="rounded-lg shadow-md w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Step 5 */}
            <div className="relative">
              <div className="md:flex items-center">
                <div className="md:w-1/2 md:pr-8 mb-8 md:mb-0">
                  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">5. Check-Out Process</h3>
                    <p className="text-gray-600 mb-4">
                      When leaving, visitors complete the check-out process by tapping their badge at exit points. This records their departure time and deactivates their access credentials.
                    </p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Quick NFC tap for check-out</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Automatic badge deactivation</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>Visit duration recorded for analytics</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="hidden md:flex items-center justify-center w-full md:w-auto">
                  <div className="bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg z-10">
                    <LogOut className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-8 md:text-right">
                  <div className="md:hidden bg-blue-600 rounded-full h-12 w-12 flex items-center justify-center shadow-lg mb-4 mx-auto">
                    <LogOut className="h-6 w-6 text-white" />
                  </div>
                  <img 
                    src="https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                    alt="Check-Out Process" 
                    className="rounded-lg shadow-md w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">See It In Action</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Watch our interactive demo to see how the GITAM Visitor Management System works in a real-world scenario
            </p>
          </div>
          
          <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
            <div className="w-full h-0 pb-[56.25%] relative bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                <p className="text-gray-600 text-center mb-4">Interactive demo video would be embedded here</p>
                <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                  Watch Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to implement GITAM VMS?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Contact our team to schedule a personalized demonstration and learn how to get started.
          </p>
          <Link 
            to="/contact" 
            className="inline-block px-6 py-3 bg-white text-blue-600 font-medium rounded-md hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;