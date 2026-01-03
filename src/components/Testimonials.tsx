import React from 'react';
import { Star } from 'lucide-react';
const testimonials = [{
  body: 'Laborum quis quam. Dolorum et ut quod quia. Voluptas numquam delectus nihil. Aut enim doloremque et ipsam.',
  author: {
    name: 'Leslie Alexander',
    handle: 'lesliealexander',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    role: 'Co-Founder / CEO'
  }
}, {
  body: 'Aut reprehenderit voluptatem eum asperiores beatae id. Iure molestiae ipsam ut officia rem nulla blanditiis.',
  author: {
    name: 'Michael Foster',
    handle: 'michaelfoster',
    imageUrl: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    role: 'CTO'
  }
}, {
  body: 'Voluptas quos itaque ipsam in voluptatem est. Iste eos blanditiis repudiandae. Quod et maxime sed illo.',
  author: {
    name: 'Dries Vincent',
    handle: 'driesvincent',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    role: 'Product Manager'
  }
}];
export function Testimonials() {
  return <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-indigo-600">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            We have worked with thousands of amazing people
          </p>
        </div>
        <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map(testimonial => <div key={testimonial.author.handle} className="rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
                </div>
                <blockquote className="text-slate-700 leading-relaxed">
                  <p>"{testimonial.body}"</p>
                </blockquote>
                <div className="mt-6 flex items-center gap-x-4">
                  <img className="h-10 w-10 rounded-full bg-slate-50" src={testimonial.author.imageUrl} alt="" />
                  <div>
                    <div className="font-semibold text-slate-900">
                      {testimonial.author.name}
                    </div>
                    <div className="text-sm leading-6 text-slate-600">
                      {testimonial.author.role}
                    </div>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </div>
    </section>;
}