import React, { useState } from 'react';
import { useApp } from './AppContext';
import { AppData, ServiceItem, PortfolioItem, InsightPost } from '../types';
import { ICONS_LIST } from '../constants';
import { Button, Input, TextArea, FileUpload } from './UI';
import { Trash2, Plus, Sparkles, X } from 'lucide-react';
import { generateContent } from '../services/geminiService';

const TabButton: React.FC<{ active: boolean, onClick: () => void, children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
      active 
        ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border-t border-l border-r border-gray-200 dark:border-gray-700' 
        : 'bg-gray-100 dark:bg-gray-900 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
    }`}
  >
    {children}
  </button>
);

export const AdminDashboard: React.FC = () => {
  const { data, updateData, toggleAdmin } = useApp();
  const [activeTab, setActiveTab] = useState<'general' | 'hero' | 'services' | 'portfolio' | 'insights'>('general');
  const [generatingField, setGeneratingField] = useState<string | null>(null);

  // Helper for AI Generation
  const handleAIGenerate = async (fieldKey: string, prompt: string, updateFn: (val: string) => void) => {
    setGeneratingField(fieldKey);
    const content = await generateContent(prompt, `This is for a business portfolio website named ${data.config.name}.`);
    updateFn(content);
    setGeneratingField(null);
  };

  // General Config Handlers
  const handleConfigChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    updateData({ config: { ...data.config, [e.target.name]: e.target.value } });
  };

  // Hero Handlers
  const handleHeroChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    updateData({ hero: { ...data.hero, [e.target.name]: e.target.value } });
  };

  // Service Handlers
  const updateService = (index: number, field: keyof ServiceItem, value: string) => {
    const newServices = [...data.services];
    newServices[index] = { ...newServices[index], [field]: value };
    updateData({ services: newServices });
  };
  const addService = () => updateData({ services: [...data.services, { id: Date.now().toString(), title: "New Service", description: "Description", iconName: "Zap" }] });
  const removeService = (index: number) => updateData({ services: data.services.filter((_, i) => i !== index) });

  // Portfolio Handlers
  const updatePortfolio = (index: number, field: keyof PortfolioItem, value: string) => {
    const newPortfolio = [...data.portfolio];
    newPortfolio[index] = { ...newPortfolio[index], [field]: value };
    updateData({ portfolio: newPortfolio });
  };
  const addPortfolio = () => updateData({ portfolio: [...data.portfolio, { id: Date.now().toString(), title: "Project Name", category: "Web", description: "Short description", imageUrl: "https://picsum.photos/400/300" }] });
  const removePortfolio = (index: number) => updateData({ portfolio: data.portfolio.filter((_, i) => i !== index) });

  // Insights Handlers
  const updateInsight = (index: number, field: keyof InsightPost, value: string) => {
    const newInsights = [...data.insights];
    newInsights[index] = { ...newInsights[index], [field]: value };
    updateData({ insights: newInsights });
  };
  const addInsight = () => updateData({ insights: [...data.insights, { id: Date.now().toString(), title: "New Article", date: new Date().toISOString().split('T')[0], excerpt: "Summary...", content: "Full content...", coverImage: "https://picsum.photos/400/300" }] });
  const removeInsight = (index: number) => updateData({ insights: data.insights.filter((_, i) => i !== index) });


  return (
    <div className="fixed inset-0 z-50 bg-gray-100 dark:bg-gray-900 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
          <Button variant="secondary" onClick={toggleAdmin}><X className="w-4 h-4 mr-2" /> Close</Button>
        </div>

        <div className="flex space-x-1 mb-6 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
          {['general', 'hero', 'services', 'portfolio', 'insights'].map((tab) => (
            <TabButton key={tab} active={activeTab === tab} onClick={() => setActiveTab(tab as any)}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </TabButton>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          
          {/* General Config */}
          {activeTab === 'general' && (
            <div className="space-y-4 max-w-2xl">
              <Input label="Company Name" name="name" value={data.config.name} onChange={handleConfigChange} />
              <Input label="Tagline" name="tagline" value={data.config.tagline} onChange={handleConfigChange} />
              <FileUpload label="Logo Image" currentPreview={data.config.logoUrl} onFileSelect={(b64) => updateData({ config: { ...data.config, logoUrl: b64 } })} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Email" name="email" value={data.config.email} onChange={handleConfigChange} />
                <Input label="Phone" name="phone" value={data.config.phone} onChange={handleConfigChange} />
              </div>
              <Input label="Address" name="address" value={data.config.address} onChange={handleConfigChange} />
            </div>
          )}

          {/* Hero Section */}
          {activeTab === 'hero' && (
             <div className="space-y-4 max-w-2xl">
               <div className="relative">
                 <Input label="Hero Title" name="title" value={data.hero.title} onChange={handleHeroChange} />
                 <button onClick={() => handleAIGenerate('heroTitle', 'Write a powerful, short 5-7 word hero title for the homepage.', (val) => updateData({ hero: {...data.hero, title: val} }))} 
                   className="absolute top-8 right-2 p-1 text-blue-500 hover:text-blue-600" title="AI Polish">
                   {generatingField === 'heroTitle' ? <span className="animate-spin">⌛</span> : <Sparkles className="w-4 h-4" />}
                 </button>
               </div>
               
               <div className="relative">
                <TextArea label="Subtitle" name="subtitle" value={data.hero.subtitle} onChange={handleHeroChange} rows={3} />
                <button onClick={() => handleAIGenerate('heroSub', 'Write a compelling 2 sentence subtitle for the homepage hero section.', (val) => updateData({ hero: {...data.hero, subtitle: val} }))} 
                   className="absolute top-8 right-2 p-1 text-blue-500 hover:text-blue-600" title="AI Polish">
                   {generatingField === 'heroSub' ? <span className="animate-spin">⌛</span> : <Sparkles className="w-4 h-4" />}
                 </button>
               </div>
               
               <Input label="CTA Text" name="ctaText" value={data.hero.ctaText} onChange={handleHeroChange} />
               <FileUpload label="Background Image" currentPreview={data.hero.backgroundImage} onFileSelect={(b64) => updateData({ hero: { ...data.hero, backgroundImage: b64 } })} />
             </div>
          )}

          {/* Services */}
          {activeTab === 'services' && (
            <div className="space-y-8">
              {data.services.map((service, index) => (
                <div key={service.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg relative">
                  <div className="absolute top-4 right-4 cursor-pointer text-red-500" onClick={() => removeService(index)}><Trash2 className="w-5 h-5" /></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
                    <Input label="Title" value={service.title} onChange={(e) => updateService(index, 'title', e.target.value)} />
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Icon</label>
                      <select 
                        value={service.iconName} 
                        onChange={(e) => updateService(index, 'iconName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-800 dark:text-white"
                      >
                        {ICONS_LIST.map(icon => <option key={icon} value={icon}>{icon}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="relative">
                    <TextArea label="Description" value={service.description} onChange={(e) => updateService(index, 'description', e.target.value)} />
                    <button onClick={() => handleAIGenerate(`servDesc_${index}`, `Write a short, punchy 1-sentence description for a service called ${service.title}.`, (val) => updateService(index, 'description', val))} 
                      className="absolute top-8 right-2 p-1 text-blue-500 hover:text-blue-600" title="AI Polish">
                      {generatingField === `servDesc_${index}` ? <span className="animate-spin">⌛</span> : <Sparkles className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
              <Button onClick={addService}><Plus className="w-4 h-4 mr-2" /> Add Service</Button>
            </div>
          )}

          {/* Portfolio */}
          {activeTab === 'portfolio' && (
             <div className="space-y-8">
             {data.portfolio.map((item, index) => (
               <div key={item.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg relative">
                 <div className="absolute top-4 right-4 cursor-pointer text-red-500" onClick={() => removePortfolio(index)}><Trash2 className="w-5 h-5" /></div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <Input label="Project Title" value={item.title} onChange={(e) => updatePortfolio(index, 'title', e.target.value)} />
                   <Input label="Category" value={item.category} onChange={(e) => updatePortfolio(index, 'category', e.target.value)} />
                   <Input label="Client" value={item.client || ''} onChange={(e) => updatePortfolio(index, 'client', e.target.value)} />
                 </div>
                 <div className="mt-4 relative">
                    <TextArea label="Description" value={item.description} onChange={(e) => updatePortfolio(index, 'description', e.target.value)} />
                    <button onClick={() => handleAIGenerate(`portDesc_${index}`, `Write a compelling 2 sentence description for a portfolio project called ${item.title} in category ${item.category}.`, (val) => updatePortfolio(index, 'description', val))} 
                      className="absolute top-8 right-2 p-1 text-blue-500 hover:text-blue-600" title="AI Polish">
                      {generatingField === `portDesc_${index}` ? <span className="animate-spin">⌛</span> : <Sparkles className="w-4 h-4" />}
                    </button>
                 </div>
                 <FileUpload label="Project Image" currentPreview={item.imageUrl} onFileSelect={(b64) => updatePortfolio(index, 'imageUrl', b64)} />
               </div>
             ))}
             <Button onClick={addPortfolio}><Plus className="w-4 h-4 mr-2" /> Add Project</Button>
           </div>
          )}

          {/* Insights */}
          {activeTab === 'insights' && (
             <div className="space-y-8">
             {data.insights.map((post, index) => (
               <div key={post.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg relative">
                 <div className="absolute top-4 right-4 cursor-pointer text-red-500" onClick={() => removeInsight(index)}><Trash2 className="w-5 h-5" /></div>
                 <Input label="Title" value={post.title} onChange={(e) => updateInsight(index, 'title', e.target.value)} />
                 <Input label="Date" type="date" value={post.date} onChange={(e) => updateInsight(index, 'date', e.target.value)} />
                 <TextArea label="Excerpt" value={post.excerpt} onChange={(e) => updateInsight(index, 'excerpt', e.target.value)} />
                 <div className="relative">
                   <TextArea label="Content" rows={6} value={post.content} onChange={(e) => updateInsight(index, 'content', e.target.value)} />
                   <button onClick={() => handleAIGenerate(`insightContent_${index}`, `Write a 2-paragraph blog post content about: ${post.title}.`, (val) => updateInsight(index, 'content', val))} 
                      className="absolute top-8 right-2 p-1 text-blue-500 hover:text-blue-600" title="AI Generate">
                      {generatingField === `insightContent_${index}` ? <span className="animate-spin">⌛</span> : <Sparkles className="w-4 h-4" />}
                    </button>
                 </div>
                 <FileUpload label="Cover Image" currentPreview={post.coverImage} onFileSelect={(b64) => updateInsight(index, 'coverImage', b64)} />
               </div>
             ))}
             <Button onClick={addInsight}><Plus className="w-4 h-4 mr-2" /> Add Article</Button>
           </div>
          )}

        </div>
      </div>
    </div>
  );
};