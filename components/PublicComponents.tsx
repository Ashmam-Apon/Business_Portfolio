import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { useApp } from './AppContext';
import { Button, Input } from './UI';

// Dynamic Icon Renderer
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
};

export const Header: React.FC = () => {
  const { data, toggleTheme, theme } = useApp();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            {data.config.logoUrl ? (
              <img src={data.config.logoUrl} alt="Logo" className="h-8 w-auto mr-3" />
            ) : (
              <div className="h-8 w-8 bg-blue-600 rounded-md mr-3 flex items-center justify-center text-white font-bold">N</div>
            )}
            <span className="font-bold text-xl text-gray-900 dark:text-white">{data.config.name}</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {['Services', 'Portfolio', 'Insights', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button onClick={toggleTheme} className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
              {theme === 'light' ? <Icons.Moon className="w-5 h-5" /> : <Icons.Sun className="w-5 h-5" />}
            </button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600 dark:text-gray-300" title="Toggle menu">
               <Icons.Menu className="w-6 h-6" />
             </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
             {['Services', 'Portfolio', 'Insights', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800">
                {item}
              </a>
            ))}
             <button onClick={toggleTheme} className="w-full text-left px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200">
               {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
             </button>
          </div>
        </div>
      )}
    </header>
  );
};

export const Hero: React.FC = () => {
  const { data } = useApp();
  return (
    <div className="relative bg-gray-900 h-[600px] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <img src={data.hero.backgroundImage} alt="Hero Background" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
            {data.hero.title}
          </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            {data.hero.subtitle}
          </p>
          <div className="flex space-x-4">
            <a href="#contact" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:text-lg transition-transform transform hover:scale-105">
              {data.hero.ctaText}
            </a>
            <a href="#portfolio" className="inline-flex items-center justify-center px-8 py-3 border border-gray-500 text-base font-medium rounded-md text-gray-200 hover:bg-gray-800 md:text-lg transition-all">
              View Work
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ServicesList: React.FC = () => {
  const { data } = useApp();
  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">Our Expertise</h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Tailored solutions to drive your business forward.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.services.map((service) => (
            <div key={service.id} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-lg p-8 transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6">
                <DynamicIcon name={service.iconName} className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const PortfolioList: React.FC = () => {
  const { data } = useApp();
  return (
    <section id="portfolio" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
             <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">Selected Works</h2>
             <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">Showcasing our best achievements.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {data.portfolio.map((item) => (
            <div key={item.id} className="group relative bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="aspect-w-16 aspect-h-9 h-64 overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                 <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-2">{item.category}</span>
                 <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                 <p className="text-gray-300 text-sm mb-4 line-clamp-2">{item.description}</p>
                 {item.client && <p className="text-gray-400 text-xs">Client: {item.client}</p>}
              </div>
              <div className="p-6 md:hidden">
                 <span className="text-blue-600 dark:text-blue-400 text-xs font-semibold tracking-wider uppercase mb-1 block">{item.category}</span>
                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                 <p className="text-gray-600 dark:text-gray-300 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const InsightsList: React.FC = () => {
  const { data } = useApp();
  return (
    <section id="insights" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl mb-12 text-center">Latest Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.insights.map((post) => (
            <article key={post.id} className="flex flex-col bg-white dark:bg-gray-900 rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="h-48 w-full overflow-hidden">
                <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 p-6 flex flex-col">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <Icons.Calendar className="w-4 h-4 mr-2" />
                  <time>{post.date}</time>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 flex-1 text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <a href="#" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm">
                  Read Article <Icons.ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ContactSection: React.FC = () => {
  const { data } = useApp();
  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
           <div>
             <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Let's start a conversation.</h2>
             <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
               Ready to take your business to the next level? Contact us today to discuss your project.
             </p>
             
             <div className="space-y-6">
                <div className="flex items-start">
                  <Icons.MapPin className="w-6 h-6 text-blue-600 mt-1 mr-4" />
                  <div>
                    <h4 className="text-base font-bold text-gray-900 dark:text-white">Office</h4>
                    <p className="text-gray-600 dark:text-gray-400">{data.config.address}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Icons.Mail className="w-6 h-6 text-blue-600 mt-1 mr-4" />
                  <div>
                    <h4 className="text-base font-bold text-gray-900 dark:text-white">Email</h4>
                    <a href={`mailto:${data.config.email}`} className="text-gray-600 dark:text-gray-400 hover:text-blue-600">{data.config.email}</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <Icons.Phone className="w-6 h-6 text-blue-600 mt-1 mr-4" />
                  <div>
                    <h4 className="text-base font-bold text-gray-900 dark:text-white">Phone</h4>
                    <p className="text-gray-600 dark:text-gray-400">{data.config.phone}</p>
                  </div>
                </div>
             </div>
           </div>
           
           <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl shadow-lg">
             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               <div>
                 <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                 <input type="text" id="name" className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:text-white px-4 py-2" />
               </div>
               <div>
                 <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                 <input type="email" id="email" className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:text-white px-4 py-2" />
               </div>
               <div>
                 <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                 <textarea id="message" rows={4} className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:text-white px-4 py-2"></textarea>
               </div>
               <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                 Send Message
               </button>
             </form>
           </div>
         </div>
       </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  const { data, toggleAdmin, isAdmin } = useApp();
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      toggleAdmin();
      setShowLogin(false);
      setPassword('');
      setError('');
    } else {
      setError('Invalid password');
    }
  };

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="text-xl font-bold text-gray-900 dark:text-white">{data.config.name}</span>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
        
        <div className="flex items-center space-x-6">
           <a href={data.config.socialTwitter} className="text-gray-400 hover:text-gray-500">
            <span className="sr-only">Twitter</span>
            <Icons.Twitter className="w-6 h-6" />
          </a>
          <a href={data.config.socialLinkedin} className="text-gray-400 hover:text-gray-500">
            <span className="sr-only">LinkedIn</span>
            <Icons.Linkedin className="w-6 h-6" />
          </a>
          
          <button 
            onClick={() => isAdmin ? toggleAdmin() : setShowLogin(true)} 
            className="text-gray-400 hover:text-blue-600 transition-colors p-2"
            title="Admin Access"
          >
            {isAdmin ? <Icons.Unlock className="w-5 h-5" /> : <Icons.Lock className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-sm relative">
            <button 
              onClick={() => setShowLogin(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              title="Close login dialog"
            >
              <Icons.X className="w-5 h-5" />
            </button>
            
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Admin Access</h3>
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <Input 
                  type="password" 
                  placeholder="Enter Password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoFocus
                />
              </div>
              {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
};
