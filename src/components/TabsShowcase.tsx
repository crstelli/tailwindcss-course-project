import React, { useState, Component } from 'react';
import { Layers, Cpu, BoxIcon } from 'lucide-react';
export function TabsShowcase() {
  const [activeTab, setActiveTab] = useState('design');
  const tabs = [{
    id: 'design',
    label: 'Design',
    icon: Layers
  }, {
    id: 'development',
    label: 'Development',
    icon: CodeContent
  }, {
    id: 'deployment',
    label: 'Deployment',
    icon: BoxIcon
  }];
  return <section id="components" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Interactive Components
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Smooth transitions and state management for delightful user
            interfaces.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="w-full">
            <div className="grid w-full grid-cols-3 rounded-xl bg-slate-100 p-1.5">
              {tabs.map(tab => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`
                    flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium leading-5 ring-white ring-opacity-60 ring-offset-2 ring-offset-indigo-400 focus:outline-none focus:ring-2
                    ${activeTab === tab.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-white/[0.12] hover:text-slate-700'}
                    transition-all duration-200 ease-out
                  `}>
                  <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>)}
            </div>

            <div className="mt-6 min-h-[300px] rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
              {activeTab === 'design' && <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-xl font-semibold text-slate-900">
                    Design System
                  </h3>
                  <p className="mt-4 text-slate-600">
                    Our design system is built on a comprehensive set of tokens
                    that ensure consistency across all products. From typography
                    to color palettes, every decision is intentional.
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="h-20 rounded-lg bg-indigo-500 shadow-sm"></div>
                    <div className="h-20 rounded-lg bg-indigo-400 shadow-sm"></div>
                    <div className="h-20 rounded-lg bg-indigo-300 shadow-sm"></div>
                    <div className="h-20 rounded-lg bg-indigo-200 shadow-sm"></div>
                  </div>
                </div>}

              {activeTab === 'development' && <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-xl font-semibold text-slate-900">
                    Development Workflow
                  </h3>
                  <p className="mt-4 text-slate-600">
                    Built with modern tools for maximum efficiency. Hot module
                    replacement, type safety, and automated testing come
                    standard out of the box.
                  </p>
                  <div className="mt-6 rounded-lg bg-slate-900 p-4 font-mono text-sm text-slate-50">
                    <div className="flex gap-2">
                      <span className="text-indigo-400">$</span>
                      <span>npm install @tailwind/showcase</span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span className="text-indigo-400">$</span>
                      <span>npm run dev</span>
                    </div>
                    <div className="mt-2 text-green-400">Ready in 245ms</div>
                  </div>
                </div>}

              {activeTab === 'deployment' && <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-xl font-semibold text-slate-900">
                    Global Deployment
                  </h3>
                  <p className="mt-4 text-slate-600">
                    Deploy to the edge in seconds. Our infrastructure scales
                    automatically to handle millions of requests without
                    breaking a sweat.
                  </p>
                  <div className="mt-8 flex items-center justify-center">
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-indigo-100">
                      <div className="absolute h-full w-full animate-ping rounded-full bg-indigo-200 opacity-75"></div>
                      <Cpu className="h-12 w-12 text-indigo-600" />
                    </div>
                  </div>
                </div>}
            </div>
          </div>
        </div>
      </div>
    </section>;
}
function CodeContent(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>;
}