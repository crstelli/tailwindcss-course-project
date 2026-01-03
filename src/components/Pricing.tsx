import React from 'react';
import { Check } from 'lucide-react';
const tiers = [{
  name: 'Basic',
  id: 'tier-basic',
  href: '#',
  priceMonthly: '$19',
  description: 'Everything necessary to get started.',
  features: ['5 products', 'Up to 1,000 subscribers', 'Basic analytics', '48-hour support response'],
  mostPopular: false
}, {
  name: 'Essential',
  id: 'tier-essential',
  href: '#',
  priceMonthly: '$49',
  description: 'Perfect for growing businesses.',
  features: ['25 products', 'Up to 10,000 subscribers', 'Advanced analytics', '24-hour support response', 'Marketing automations'],
  mostPopular: true
}, {
  name: 'Growth',
  id: 'tier-growth',
  href: '#',
  priceMonthly: '$99',
  description: 'Advanced features for scaling teams.',
  features: ['Unlimited products', 'Unlimited subscribers', 'Custom reporting', '1-hour support response', 'Marketing automations', 'Custom integrations'],
  mostPopular: false
}];
function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
export function Pricing() {
  return <section id="pricing" className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Pricing
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Pricing plans for teams of all sizes
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-slate-600">
          Choose the perfect plan for your needs. Always know what you'll pay.
        </p>

        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8">
          {tiers.map(tier => <div key={tier.id} className={classNames(tier.mostPopular ? 'ring-2 ring-indigo-600 scale-105 z-10' : 'ring-1 ring-slate-200', 'rounded-3xl bg-white p-8 xl:p-10 shadow-sm transition-all duration-300')}>
              <div className="flex items-center justify-between gap-x-4">
                <h3 id={tier.id} className={classNames(tier.mostPopular ? 'text-indigo-600' : 'text-slate-900', 'text-lg font-semibold leading-8')}>
                  {tier.name}
                </h3>
                {tier.mostPopular ? <p className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold leading-5 text-indigo-600">
                    Most popular
                  </p> : null}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {tier.description}
              </p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-4xl font-bold tracking-tight text-slate-900">
                  {tier.priceMonthly}
                </span>
                <span className="text-sm font-semibold leading-6 text-slate-600">
                  /month
                </span>
              </p>
              <a href={tier.href} aria-describedby={tier.id} className={classNames(tier.mostPopular ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500' : 'bg-white text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300', 'mt-6 block rounded-xl px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors')}>
                Buy plan
              </a>
              <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-slate-600">
                {tier.features.map(feature => <li key={feature} className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-indigo-600" aria-hidden="true" />
                    {feature}
                  </li>)}
              </ul>
            </div>)}
        </div>
      </div>
    </section>;
}