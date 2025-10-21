import React, { useState } from 'react';
import { 
  Zap, Users, TrendingUp, Smartphone, BarChart3, Share2, 
  Bell, Target, Globe, Award, ArrowRight, Check, 
  MessageSquare, Mail, Phone, Building2, Star, ChevronRight 
} from 'lucide-react';
import Dashboard from './Dashboard';
import './App.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

function App() {
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [authToken, setAuthToken] = useState(null);
  const [loginFormData, setLoginFormData] = useState({ email: '', password: '' });
  const [loginStatus, setLoginStatus] = useState('');
  const [leadFormData, setLeadFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: 'Standard'
  });
  const [submitStatus, setSubmitStatus] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginStatus('submitting');
    
    try {
      const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginFormData)
      });
      
      if (response.ok) {
        const data = await response.json();
        setAuthToken(data.access_token);
        setShowLoginForm(false);
        setShowDashboard(true);
        setLoginStatus('');
      } else {
        setLoginStatus('error');
      }
    } catch (error) {
      setLoginStatus('error');
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    
    try {
      const response = await fetch(`${BACKEND_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...leadFormData,
          source: 'website'
        })
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setLeadFormData({ name: '', email: '', phone: '', company: '', interest: 'Standard' });
        setTimeout(() => {
          setShowLeadForm(false);
          setSubmitStatus('');
        }, 2000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  if (showDashboard && authToken) {
    return <Dashboard token={authToken} onBack={() => setShowDashboard(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-sky overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5" 
            alt="Technology Background" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-sky-blue/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-midnight-blue/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 px-6 py-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Zap className="w-8 h-8 text-sky-blue" />
              <span className="text-2xl font-poppins font-bold text-midnight-blue">Taplyzer</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-midnight-blue hover:text-sky-blue transition">Features</a>
              <a href="#pricing" className="text-midnight-blue hover:text-sky-blue transition">Pricing</a>
              <a href="#industries" className="text-midnight-blue hover:text-sky-blue transition">Industries</a>
              <button 
                onClick={() => setShowLoginForm(true)}
                className="text-sky-blue hover:text-midnight-blue transition font-medium"
                data-testid="nav-login-btn"
              >
                Login
              </button>
            </div>
            <button 
              onClick={() => setShowLeadForm(true)}
              className="bg-sky-blue text-white px-6 py-2.5 rounded-lg font-medium hover:bg-opacity-90 transition shadow-lg hover:shadow-xl"
              data-testid="nav-get-started-btn"
            >
              Get Started
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-poppins font-bold text-midnight-blue mb-6 leading-tight" data-testid="hero-headline">
              Smart Business Cards for <span className="text-sky-blue">Smart Connections</span>
            </h1>
            <p className="text-xl md:text-2xl text-midnight-blue/80 mb-10 font-inter">
              Taplyzer helps professionals and brands connect, share, and grow — in one tap.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button 
                onClick={() => setShowLeadForm(true)}
                className="bg-sky-blue text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-opacity-90 transition shadow-xl hover:shadow-2xl hover:scale-105 transform"
                data-testid="hero-get-card-btn"
              >
                Get Your Card
              </button>
              <button className="glass-white text-midnight-blue px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition">
                Watch Demo
              </button>
            </div>

            {/* 3D Card Visual */}
            <div className="relative mt-16">
              <div className="glass-white rounded-3xl p-8 max-w-2xl mx-auto shadow-2xl transform hover:scale-105 transition duration-500 animate-float">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-sky-blue to-midnight-blue rounded-full"></div>
                    <div className="text-left">
                      <h3 className="font-bold text-xl text-midnight-blue">Your Name</h3>
                      <p className="text-midnight-blue/60">Professional Title</p>
                    </div>
                  </div>
                  <Zap className="w-12 h-12 text-sky-blue animate-glow" />
                </div>
                <div className="h-12 bg-gradient-to-r from-sky-blue/20 to-transparent rounded-lg mb-2"></div>
                <div className="h-12 bg-gradient-to-r from-sky-blue/20 to-transparent rounded-lg w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white" id="how-it-works">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-midnight-blue mb-4">How It Works</h2>
            <p className="text-xl text-midnight-blue/70">Three simple steps to transform your networking</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: 1, icon: Smartphone, title: 'Tap', desc: 'Tap your Taplyzer card on any phone', image: 'https://images.unsplash.com/photo-1754494977432-425fb917df70' },
              { step: 2, icon: Share2, title: 'Connect', desc: 'Instantly share your digital profile, links & contacts', image: 'https://images.unsplash.com/photo-1628891439478-c613e85af7d6' },
              { step: 3, icon: TrendingUp, title: 'Grow', desc: 'Capture leads, get analytics, and close deals faster', image: 'https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b' }
            ].map((item) => (
              <div key={item.step} className="text-center group" data-testid={`how-it-works-step-${item.step}`}>
                <div className="glass-blue rounded-2xl overflow-hidden hover:shadow-2xl transition duration-500 transform hover:-translate-y-2">
                  <div className="h-48 overflow-hidden relative">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-sky-blue/30"></div>
                  </div>
                  <div className="p-8">
                    <div className="w-20 h-20 bg-sky-blue rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-glow -mt-16 relative z-10 border-4 border-white">
                      <item.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="text-6xl font-bold text-sky-blue/20 mb-4">{item.step}</div>
                    <h3 className="text-2xl font-bold text-midnight-blue mb-3">{item.title}</h3>
                    <p className="text-midnight-blue/70">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Tiers Section */}
      <section className="py-24 bg-gradient-to-b from-white to-soft-silver" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-midnight-blue mb-4">Choose Your Plan</h2>
            <p className="text-xl text-midnight-blue/70">Perfect for every professional and business</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: 'Standard', 
                tagline: 'Tap. Share. Connect.', 
                price: '$49',
                features: ['Smart NFC + QR', 'Digital Profile', 'Contact Sharing', 'Basic Analytics', 'PVC Card'],
                popular: false
              },
              { 
                name: 'Custom', 
                tagline: 'Your Brand. Your Flow.', 
                price: '$99',
                features: ['Everything in Standard', 'Custom Branding', 'Lead Capture Form', 'WhatsApp Alerts', 'Metal Card', 'Team Management'],
                popular: true
              },
              { 
                name: 'Elite', 
                tagline: 'Data That Drives Growth.', 
                price: '$199',
                features: ['Everything in Custom', 'Advanced Analytics', 'CRM Integration', 'AI Auto-Responder', 'Carbon Fiber Card', 'White-Label Domain', 'Priority Support'],
                popular: false
              }
            ].map((plan, idx) => (
              <div 
                key={idx}
                className={`glass-white rounded-3xl p-8 hover:shadow-2xl transition duration-500 transform hover:-translate-y-2 relative ${plan.popular ? 'border-2 border-sky-blue' : ''}`}
                data-testid={`pricing-plan-${plan.name.toLowerCase()}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-sky-blue text-white px-6 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-3xl font-bold text-midnight-blue mb-2">{plan.name}</h3>
                <p className="text-midnight-blue/60 mb-6">{plan.tagline}</p>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-sky-blue">{plan.price}</span>
                  <span className="text-midnight-blue/60">/card</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-midnight-blue/80">
                      <Check className="w-5 h-5 text-sky-blue mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setShowLeadForm(true)}
                  className={`w-full py-3 rounded-xl font-semibold transition ${
                    plan.popular 
                      ? 'bg-sky-blue text-white hover:bg-opacity-90 shadow-lg' 
                      : 'bg-midnight-blue/10 text-midnight-blue hover:bg-midnight-blue/20'
                  }`}
                  data-testid={`pricing-select-${plan.name.toLowerCase()}`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-24 bg-white" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-midnight-blue mb-4">Powerful Features</h2>
            <p className="text-xl text-midnight-blue/70">Everything you need to network smarter</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Smartphone, title: 'Smart NFC + QR', desc: 'Works on all devices' },
              { icon: BarChart3, title: 'Real-Time Dashboard', desc: 'Track every interaction' },
              { icon: Bell, title: 'WhatsApp Alerts', desc: 'Instant lead notifications' },
              { icon: Target, title: 'Custom Branding', desc: 'Your logo, your colors' },
              { icon: TrendingUp, title: 'Tap Analytics', desc: 'Know who viewed' },
              { icon: Share2, title: 'CRM Integration', desc: 'Sync with your tools' },
              { icon: MessageSquare, title: 'AI Auto-Responder', desc: 'Never miss a lead' },
              { icon: Users, title: 'Team Management', desc: 'Manage multiple cards' },
              { icon: Globe, title: 'White-Label Domain', desc: 'yourcompany.com' },
              { icon: Award, title: 'Referral Tracking', desc: 'Reward your network' }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="glass-blue rounded-xl p-6 hover:shadow-xl transition duration-300 transform hover:-translate-y-1 text-center"
                data-testid={`feature-${idx}`}
              >
                <feature.icon className="w-10 h-10 text-sky-blue mx-auto mb-4" />
                <h3 className="font-bold text-midnight-blue mb-2">{feature.title}</h3>
                <p className="text-sm text-midnight-blue/70">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => setShowLeadForm(true)}
              className="text-sky-blue font-semibold inline-flex items-center hover:underline"
            >
              See All Features <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-gradient-to-b from-white to-soft-silver" id="industries">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-midnight-blue mb-4">Perfect For Every Industry</h2>
            <p className="text-xl text-midnight-blue/70">Trusted by professionals across sectors</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: 'Business Professionals', desc: 'Entrepreneurs, consultants, executives', image: 'https://images.unsplash.com/photo-1709715357520-5e1047a2b691' },
              { icon: Users, title: 'Training Institutes', desc: 'Course leads and student enrollment', image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740' },
              { icon: Target, title: 'Agencies & Startups', desc: 'Client acquisition and networking', image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952' },
              { icon: Award, title: 'Doctors & Clinics', desc: 'Patient referrals and appointments', image: 'https://images.unsplash.com/photo-1616587656977-ac36a5a430bc' },
              { icon: Globe, title: 'Real Estate Agents', desc: 'Property inquiries and closures', image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg' },
              { icon: MessageSquare, title: 'Influencers & Speakers', desc: 'Brand collaborations and bookings', image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521' }
            ].map((industry, idx) => (
              <div 
                key={idx}
                className="glass-white rounded-2xl overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
                data-testid={`industry-${idx}`}
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={industry.image} alt={industry.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-midnight-blue/50"></div>
                </div>
                <div className="p-8">
                  <industry.icon className="w-12 h-12 text-sky-blue mb-4" />
                  <h3 className="text-xl font-bold text-midnight-blue mb-2">{industry.title}</h3>
                  <p className="text-midnight-blue/70">{industry.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-midnight-blue mb-4">Loved by Professionals</h2>
            <p className="text-xl text-midnight-blue/70">Join 500+ brands growing with Taplyzer</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Business Consultant', company: 'Growth Labs', rating: 5, text: 'Taplyzer transformed how I network. I capture 10x more leads at events!', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2' },
              { name: 'Michael Chen', role: 'Real Estate Agent', company: 'Prime Properties', rating: 5, text: 'The instant WhatsApp alerts mean I never miss a hot lead. Game changer!', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a' },
              { name: 'Priya Sharma', role: 'Training Institute Owner', company: 'EduMaster', rating: 5, text: 'Analytics help us track which courses get the most interest. Brilliant!', image: 'https://images.unsplash.com/photo-1629425733761-caae3b5f2e50' }
            ].map((testimonial, idx) => (
              <div 
                key={idx}
                className="glass-white rounded-2xl p-8 hover:shadow-xl transition duration-300"
                data-testid={`testimonial-${idx}`}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-midnight-blue/80 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full mr-4 overflow-hidden">
                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-midnight-blue">{testimonial.name}</h4>
                    <p className="text-sm text-midnight-blue/60">{testimonial.role}</p>
                    <p className="text-sm text-sky-blue">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20 bg-gradient-midnight">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-6">
            Build Your Smart Card Today
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join 500+ Brands Growing with Taplyzer
          </p>
          <button 
            onClick={() => setShowLeadForm(true)}
            className="bg-sky-blue text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-opacity-90 transition shadow-2xl hover:scale-105 transform inline-flex items-center"
            data-testid="cta-get-started-btn"
          >
            Get Started Now <ChevronRight className="w-6 h-6 ml-2" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-midnight-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="w-8 h-8 text-sky-blue" />
                <span className="text-2xl font-poppins font-bold">Taplyzer</span>
              </div>
              <p className="text-white/70">Smart Connections. Stronger Growth.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#features" className="hover:text-sky-blue transition">Features</a></li>
                <li><a href="#pricing" className="hover:text-sky-blue transition">Pricing</a></li>
                <li><a href="#industries" className="hover:text-sky-blue transition">Industries</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-sky-blue transition">Help Center</a></li>
                <li><a href="#" className="hover:text-sky-blue transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-sky-blue transition">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-sky-blue/20 rounded-full flex items-center justify-center hover:bg-sky-blue transition">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-sky-blue/20 rounded-full flex items-center justify-center hover:bg-sky-blue transition">
                  <MessageSquare className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-sky-blue/20 rounded-full flex items-center justify-center hover:bg-sky-blue transition">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-white/60">
            <p>&copy; 2025 Taplyzer. All rights reserved. Built with ❤️ for smarter networking.</p>
          </div>
        </div>
      </footer>

      {/* Lead Form Modal */}
      {showLeadForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowLeadForm(false)}>
          <div className="glass-white rounded-3xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()} data-testid="lead-form-modal">
            <h3 className="text-3xl font-bold text-midnight-blue mb-2">Get Your Taplyzer Card</h3>
            <p className="text-midnight-blue/70 mb-6">Fill in your details and we'll get in touch!</p>
            
            {submitStatus === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <p className="text-xl font-semibold text-midnight-blue">Thank you! We'll contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={leadFormData.name}
                  onChange={(e) => setLeadFormData({...leadFormData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-midnight-blue/20 focus:border-sky-blue focus:outline-none"
                  data-testid="lead-form-name"
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  required
                  value={leadFormData.email}
                  onChange={(e) => setLeadFormData({...leadFormData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-midnight-blue/20 focus:border-sky-blue focus:outline-none"
                  data-testid="lead-form-email"
                />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  required
                  value={leadFormData.phone}
                  onChange={(e) => setLeadFormData({...leadFormData, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-midnight-blue/20 focus:border-sky-blue focus:outline-none"
                  data-testid="lead-form-phone"
                />
                <input
                  type="text"
                  placeholder="Company (Optional)"
                  value={leadFormData.company}
                  onChange={(e) => setLeadFormData({...leadFormData, company: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-midnight-blue/20 focus:border-sky-blue focus:outline-none"
                  data-testid="lead-form-company"
                />
                <select
                  value={leadFormData.interest}
                  onChange={(e) => setLeadFormData({...leadFormData, interest: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-midnight-blue/20 focus:border-sky-blue focus:outline-none"
                  data-testid="lead-form-interest"
                >
                  <option value="Standard">Standard Plan</option>
                  <option value="Custom">Custom Plan</option>
                  <option value="Elite">Elite Plan</option>
                </select>

                {submitStatus === 'error' && (
                  <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  className="w-full bg-sky-blue text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition disabled:opacity-50"
                  data-testid="lead-form-submit"
                >
                  {submitStatus === 'submitting' ? 'Submitting...' : 'Get Started'}
                </button>
              </form>
            )}
            
            <button
              onClick={() => setShowLeadForm(false)}
              className="mt-4 text-midnight-blue/60 hover:text-midnight-blue transition w-full text-center"
              data-testid="lead-form-close"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLoginForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowLoginForm(false)}>
          <div className="glass-white rounded-3xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()} data-testid="login-form-modal">
            <h3 className="text-3xl font-bold text-midnight-blue mb-2">Dashboard Login</h3>
            <p className="text-midnight-blue/70 mb-6">Access your analytics and leads</p>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="email"
                placeholder="Email Address *"
                required
                value={loginFormData.email}
                onChange={(e) => setLoginFormData({...loginFormData, email: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-midnight-blue/20 focus:border-sky-blue focus:outline-none"
                data-testid="login-form-email"
              />
              <input
                type="password"
                placeholder="Password *"
                required
                value={loginFormData.password}
                onChange={(e) => setLoginFormData({...loginFormData, password: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-midnight-blue/20 focus:border-sky-blue focus:outline-none"
                data-testid="login-form-password"
              />

              {loginStatus === 'error' && (
                <p className="text-red-500 text-sm">Invalid email or password. Please try again.</p>
              )}

              <button
                type="submit"
                disabled={loginStatus === 'submitting'}
                className="w-full bg-sky-blue text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition disabled:opacity-50"
                data-testid="login-form-submit"
              >
                {loginStatus === 'submitting' ? 'Logging in...' : 'Login'}
              </button>
            </form>
            
            <button
              onClick={() => setShowLoginForm(false)}
              className="mt-4 text-midnight-blue/60 hover:text-midnight-blue transition w-full text-center"
              data-testid="login-form-close"
            >
              Close
            </button>

            <p className="mt-6 text-sm text-midnight-blue/60 text-center">
              Demo credentials: admin@taplyzer.com / admin123
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
