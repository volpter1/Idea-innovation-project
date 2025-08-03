import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Lightbulb, Users, Building, Shield, Target, Zap, Globe, Award, 
  ChevronRight, TrendingUp, Clock, CheckCircle, ArrowRight,
  Rocket, Brain, Cpu, Satellite, Lock, Cog
} from 'lucide-react';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animatedStats, setAnimatedStats] = useState({
    ideas: 0,
    categories: 0,
    users: 0,
    projects: 0
  });

  const heroSlides = [
    {
      title: "Innovate for Defense Excellence",
      subtitle: "Join DRDO's premier innovation portal where cutting-edge ideas transform into tomorrow's defense solutions.",
      image: "https://images.pexels.com/photos/355948/pexels-photo-355948.jpeg?auto=compress&cs=tinysrgb&w=1200",
      accent: "from-blue-900 to-blue-800"
    },
    {
      title: "Aerospace Innovation Hub",
      subtitle: "Pioneering the future of aerospace technology with revolutionary ideas and breakthrough solutions.",
      image: "https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg?auto=compress&cs=tinysrgb&w=1200",
      accent: "from-purple-900 to-purple-800"
    },
    {
      title: "AI-Powered Defense Systems",
      subtitle: "Harnessing artificial intelligence to create next-generation defense capabilities and strategic advantages.",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200",
      accent: "from-green-900 to-green-800"
    }
  ];

  const featuredCategories = [
    { 
      name: 'Artificial Intelligence', 
      icon: Brain, 
      count: '127 Ideas',
      color: 'from-blue-500 to-purple-600',
      description: 'Machine learning, neural networks, and cognitive computing'
    },
    { 
      name: 'Aerospace Technology', 
      icon: Rocket, 
      count: '89 Ideas',
      color: 'from-purple-500 to-pink-600',
      description: 'Space systems, propulsion, and flight dynamics'
    },
    { 
      name: 'VLSI Design', 
      icon: Cpu, 
      count: '156 Ideas',
      color: 'from-green-500 to-blue-600',
      description: 'Microprocessors, embedded systems, and chip design'
    },
    { 
      name: 'Cybersecurity', 
      icon: Lock, 
      count: '203 Ideas',
      color: 'from-red-500 to-orange-600',
      description: 'Information security, cryptography, and threat detection'
    },
    { 
      name: 'Defense Systems', 
      icon: Shield, 
      count: '174 Ideas',
      color: 'from-indigo-500 to-purple-600',
      description: 'Military technology, weapons systems, and tactical solutions'
    },
    { 
      name: 'Communication', 
      icon: Satellite, 
      count: '98 Ideas',
      color: 'from-teal-500 to-green-600',
      description: 'Secure communications, networking, and signal processing'
    }
  ];

  const recentAchievements = [
    {
      title: "Quantum Computing Breakthrough",
      description: "Revolutionary quantum algorithm for cryptographic applications approved for development",
      date: "2 days ago",
      category: "Quantum Technology",
      status: "Approved"
    },
    {
      title: "Autonomous Drone Navigation",
      description: "AI-powered navigation system for unmanned aerial vehicles in complex environments",
      date: "5 days ago",
      category: "Aerospace",
      status: "In Review"
    },
    {
      title: "Advanced Materials Research",
      description: "Novel composite materials for enhanced armor protection and lightweight applications",
      date: "1 week ago",
      category: "Materials Science",
      status: "Funded"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const animateStats = () => {
      const targets = { ideas: 500, categories: 50, users: 1000, projects: 25 };
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setAnimatedStats({
          ideas: Math.floor(targets.ideas * progress),
          categories: Math.floor(targets.categories * progress),
          users: Math.floor(targets.users * progress),
          projects: Math.floor(targets.projects * progress)
        });

        if (step >= steps) {
          clearInterval(timer);
          setAnimatedStats(targets);
        }
      }, stepDuration);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStats();
        observer.disconnect();
      }
    });

    const statsElement = document.getElementById('stats-section');
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="space-y-0">
      {/* Enhanced Hero Section with Carousel */}
      <section className="relative h-screen overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.accent} opacity-80`} />
            <div className="absolute inset-0 bg-black opacity-30" />
          </div>
        ))}
        
        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="animate-fade-in">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                  {heroSlides[currentSlide].title}
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
                  {heroSlides[currentSlide].subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/signup-selection"
                    className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                  >
                    <Lightbulb className="h-5 w-5 mr-2" />
                    Submit Your Innovation
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Link>
                  <Link
                    to="/login-selection"
                    className="inline-flex items-center px-8 py-4 bg-white/20 backdrop-blur-md text-white font-semibold rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
                  >
                    <Shield className="h-5 w-5 mr-2" />
                    Access Portal
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-20 animate-float">
          <div className="w-20 h-20 bg-white/10 rounded-full backdrop-blur-sm border border-white/20" />
        </div>
        <div className="absolute bottom-40 left-20 animate-float" style={{ animationDelay: '1s' }}>
          <div className="w-16 h-16 bg-blue-500/20 rounded-full backdrop-blur-sm border border-blue-300/30" />
        </div>
      </section>

      {/* Enhanced Statistics Section */}
      <section id="stats-section" className="py-20 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2523ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Innovation by Numbers
            </h2>
            <p className="text-xl text-gray-300">
              Driving India's defense technology forward through collaborative innovation
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 transform group-hover:scale-105">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 pulse-glow">
                    {animatedStats.ideas}+
                  </div>
                  <div className="text-gray-300 font-medium">Ideas Submitted</div>
                  <Lightbulb className="h-8 w-8 text-blue-400 mx-auto mt-4" />
                </div>
              </div>
            </div>

            <div className="text-center group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 transform group-hover:scale-105">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {animatedStats.categories}+
                  </div>
                  <div className="text-gray-300 font-medium">Tech Categories</div>
                  <Cog className="h-8 w-8 text-green-400 mx-auto mt-4" />
                </div>
              </div>
            </div>

            <div className="text-center group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 transform group-hover:scale-105">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {animatedStats.users}+
                  </div>
                  <div className="text-gray-300 font-medium">Active Users</div>
                  <Users className="h-8 w-8 text-purple-400 mx-auto mt-4" />
                </div>
              </div>
            </div>

            <div className="text-center group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 transform group-hover:scale-105">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {animatedStats.projects}+
                  </div>
                  <div className="text-gray-300 font-medium">Active Projects</div>
                  <Target className="h-8 w-8 text-orange-400 mx-auto mt-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Featured Categories */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Innovation Categories
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Explore cutting-edge technology domains where your innovations can make a significant impact on national defense
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={category.name}
                  className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover-lift"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  <div className="relative p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className={`p-4 rounded-xl bg-gradient-to-r ${category.color} shadow-lg`}>
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500 dark:text-gray-400">Ideas</div>
                        <div className="text-lg font-bold text-gray-900 dark:text-white">{category.count.split(' ')[0]}</div>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                      {category.name}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                      {category.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <Link
                        to="/signup-selection"
                        className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors group-hover:translate-x-2 transform duration-300"
                      >
                        Explore
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600 dark:text-green-400 font-medium">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Achievements Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Recent Breakthroughs
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Celebrating the latest innovations that are shaping the future of defense technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentAchievements.map((achievement, index) => (
              <div
                key={achievement.title}
                className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    achievement.status === 'Approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                    achievement.status === 'Funded' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                  }`}>
                    {achievement.status}
                  </span>
                  <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
                    <Clock className="h-4 w-4 mr-1" />
                    {achievement.date}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {achievement.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {achievement.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {achievement.category}
                  </span>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%20100%20100%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M11%2018c3.866%200%207-3.134%207-7s-3.134-7-7-7-7%203.134-7%207%203.134%207%207%207zm48%2025c3.866%200%207-3.134%207-7s-3.134-7-7-7-7%203.134-7%207%203.134%207%207%207zm-43-7c1.657%200%203-1.343%203-3s-1.343-3-3-3-3%201.343-3%203%201.343%203%203%203zm63%2031c1.657%200%203-1.343%203-3s-1.343-3-3-3-3%201.343-3%203%201.343%203%203%203zM34%2090c1.657%200%203-1.343%203-3s-1.343-3-3-3-3%201.343-3%203%201.343%203%203%203zm56-76c1.657%200%203-1.343%203-3s-1.343-3-3-3-3%201.343-3%203%201.343%203%203%203zM12%2086c2.21%200%204-1.79%204-4s-1.79-4-4-4-4%201.79-4%204%201.79%204%204%204zm28-65c2.21%200%204-1.79%204-4s-1.79-4-4-4-4%201.79-4%204%201.79%204%204%204zm23-11c2.76%200%205-2.24%205-5s-2.24-5-5-5-5%202.24-5%205%202.24%205%205%205zm-6%2060c2.21%200%204-1.79%204-4s-1.79-4-4-4-4%201.79-4%204%201.79%204%204%204zm29%2022c2.76%200%205-2.24%205-5s-2.24-5-5-5-5%202.24-5%205%202.24%205%205%205zM32%2063c2.76%200%205-2.24%205-5s-2.24-5-5-5-5%202.24-5%205%202.24%205%205%205zm57-13c2.76%200%205-2.24%205-5s-2.24-5-5-5-5%202.24-5%205%202.24%205%205%205zm-9-21c1.105%200%202-.895%202-2s-.895-2-2-2-2%20.895-2%202%20.895%202%202%202zM60%2091c1.105%200%202-.895%202-2s-.895-2-2-2-2%20.895-2%202%20.895%202%202%202zM35%2041c1.105%200%202-.895%202-2s-.895-2-2-2-2%20.895-2%202%20.895%202%202%202zM12%2060c1.105%200%202-.895%202-2s-.895-2-2-2-2%20.895-2%202%20.895%202%202%202z%22%20fill%3D%22%2523ffffff%22%20fill-opacity%3D%220.1%22%20fill-rule%3D%22evenodd%22/%3E%3C/svg%3E')] opacity-20" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to Shape the Future?
            </h2>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
              Join thousands of innovators who are already contributing to India's defense technology advancement. Your next breakthrough idea could change everything.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/signup-selection"
                className="group inline-flex items-center px-10 py-5 bg-white text-blue-900 font-bold text-lg rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 hover:shadow-2xl"
              >
                <Rocket className="h-6 w-6 mr-3 group-hover:animate-bounce" />
                Start Your Innovation Journey
                <ArrowRight className="h-6 w-6 ml-3 group-hover:translate-x-2 transition-transform" />
              </Link>
              
              <Link
                to="/feedback"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-900 transition-all duration-300 transform hover:scale-105"
              >
                <Globe className="h-5 w-5 mr-2" />
                Learn More
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 group-hover:bg-white/30 transition-colors">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Recognition</h3>
                <p className="text-gray-300">Get recognized for your innovative contributions</p>
              </div>
              
              <div className="group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 group-hover:bg-white/30 transition-colors">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Collaboration</h3>
                <p className="text-gray-300">Work with leading defense researchers</p>
              </div>
              
              <div className="group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 group-hover:bg-white/30 transition-colors">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Impact</h3>
                <p className="text-gray-300">Make a real difference in national security</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;