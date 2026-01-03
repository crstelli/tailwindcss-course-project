import React, { Component } from 'react';
export function Stats() {
  const stats = [{
    id: 1,
    name: 'Components Ready',
    value: '500+'
  }, {
    id: 2,
    name: 'Downloads',
    value: '25k'
  }, {
    id: 3,
    name: 'Customer Rating',
    value: '4.9/5'
  }, {
    id: 4,
    name: 'Support Response',
    value: '< 24h'
  }];
  return <section className="bg-white py-12 sm:py-16 border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Trusted by developers
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Built for scale and performance
          </p>
        </div>
        <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 text-center">
          {stats.map(stat => <div key={stat.id} className="mx-auto flex max-w-xs flex-col gap-y-2">
              <dt className="text-base leading-7 text-slate-600">
                {stat.name}
              </dt>
              <dd className="order-first text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                {stat.value}
              </dd>
            </div>)}
        </dl>
      </div>
    </section>;
}