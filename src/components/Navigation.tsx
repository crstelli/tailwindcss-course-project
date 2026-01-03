import React, { useState, Component } from 'react';
import { Menu, X, Wind } from 'lucide-react';
export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [{
    name: 'Features',
    href: '#features'
  }, {
    name: 'Components',
    href: '#components'
  }, {
    name: 'Pricing',
    href: '#pricing'
  }, {
    name: 'Resources',
    href: '#resources'
  }];
  return <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Wind className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-slate-900">
              TailwindShowcase
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navLinks.map(link => <a key={link.name} href={link.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600">
                  {link.name}
                </a>)}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a href="#" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
              Get Started
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button type="button" onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500" aria-controls="mobile-menu" aria-expanded={isOpen}>
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" aria-hidden="true" /> : <Menu className="block h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && <div className="md:hidden" id="mobile-menu">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navLinks.map(link => <a key={link.name} href={link.href} className="block rounded-md px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600">
                {link.name}
              </a>)}
            <a href="#" className="mt-4 block w-full rounded-lg bg-indigo-600 px-3 py-2 text-center text-base font-semibold text-white shadow-sm hover:bg-indigo-500">
              Get Started
            </a>
          </div>
        </div>}
    </nav>;
}