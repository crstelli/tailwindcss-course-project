import React from 'react';
import { Zap, Shield, Smartphone, Layout, Palette, Code } from 'lucide-react';
const features = [{
  name: 'Lightning Fast',
  description: 'Optimized for speed with zero runtime overhead. Your site loads instantly.',
  icon: Zap
}, {
  name: 'Secure by Default',
  description: 'Built-in security features to protect your data and your users.',
  icon: Shield
}, {
  name: 'Mobile First',
  description: 'Responsive design patterns that look great on any device size.',
  icon: Smartphone
}, {
  name: 'Modern Layouts',
  description: 'Flexbox and Grid systems made easy with utility classes.',
  icon: Layout
}, {
  name: 'Customizable Theme',
  description: 'Easily extend the default design system to match your brand.',
  icon: Palette
}, {
  name: 'Developer Friendly',
  description: 'Intellisense support and type safety for a better coding experience.',
  icon: Code
}];
export function Features() {
  return <section id="features" className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Everything you need
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Powerful features for modern apps
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Quis tellus eget adipiscing convallis sit sit eget aliquet quis.
            Suspendisse eget egestas a elementum pulvinar et feugiat blandit at.
            In mi viverra elit nunc.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map(feature => <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-indigo-600">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>)}
          </dl>
        </div>
      </div>
    </section>;
}