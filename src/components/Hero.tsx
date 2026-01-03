import React from 'react';
import { ArrowRight, Github } from 'lucide-react';
export function Hero() {
  return <section className="relative overflow-hidden bg-white pt-16 pb-20 lg:pt-24 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mx-auto mb-6 flex max-w-fit items-center justify-center space-x-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 shadow-sm transition-colors hover:bg-slate-100">
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
              New
            </span>
            <span className="text-sm font-medium text-slate-600">
              Tailwind CSS Showcase v2.0 is here
            </span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </div>

          <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            Build modern websites with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              speed and precision
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            A complete showcase of common web design patterns built with
            Tailwind CSS. Clean, responsive, and accessible components ready for
            your next project.
          </p>

          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a href="#" className="rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all">
              Start Building
            </a>
            <a href="#" className="group flex items-center gap-2 text-sm font-semibold leading-6 text-slate-900 hover:text-indigo-600 transition-colors">
              <Github className="h-5 w-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
              View on GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Decorative background blur */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
      </div>
    </section>;
}