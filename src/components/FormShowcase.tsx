import React, { Component } from 'react';
import { Mail, User, Lock, Calendar } from 'lucide-react';
export function FormShowcase() {
  return <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Form Components
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Beautifully styled inputs with focus states, validation styles, and
            icons.
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-12">
          <form className="space-y-8" onSubmit={e => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
              {/* Text Input */}
              <div className="sm:col-span-1">
                <label htmlFor="first-name" className="block text-sm font-medium leading-6 text-slate-900">
                  First name
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <User className="h-5 w-5 text-slate-400" aria-hidden="true" />
                  </div>
                  <input type="text" name="first-name" id="first-name" className="block w-full rounded-md border-0 py-2 pl-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" placeholder="John" />
                </div>
              </div>

              {/* Email Input */}
              <div className="sm:col-span-1">
                <label htmlFor="email" className="block text-sm font-medium leading-6 text-slate-900">
                  Email address
                </label>
                <div className="relative mt-2">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Mail className="h-5 w-5 text-slate-400" aria-hidden="true" />
                  </div>
                  <input type="email" name="email" id="email" className="block w-full rounded-md border-0 py-2 pl-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" placeholder="john@example.com" />
                </div>
              </div>

              {/* Select */}
              <div className="sm:col-span-2">
                <label htmlFor="role" className="block text-sm font-medium leading-6 text-slate-900">
                  Role
                </label>
                <div className="mt-2">
                  <select id="role" name="role" className="block w-full rounded-md border-0 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6">
                    <option>Developer</option>
                    <option>Designer</option>
                    <option>Product Manager</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              {/* Textarea */}
              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-sm font-medium leading-6 text-slate-900">
                  Message
                </label>
                <div className="mt-2">
                  <textarea id="message" name="message" rows={4} className="block w-full rounded-md border-0 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" placeholder="Tell us about your project..." />
                </div>
              </div>

              {/* Checkboxes */}
              <div className="sm:col-span-2">
                <fieldset>
                  <legend className="text-sm font-semibold leading-6 text-slate-900">
                    Notifications
                  </legend>
                  <div className="mt-4 space-y-4">
                    <div className="relative flex gap-x-3">
                      <div className="flex h-6 items-center">
                        <input id="comments" name="comments" type="checkbox" className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" />
                      </div>
                      <div className="text-sm leading-6">
                        <label htmlFor="comments" className="font-medium text-slate-900">
                          Comments
                        </label>
                        <p className="text-slate-500">
                          Get notified when someones posts a comment on a
                          posting.
                        </p>
                      </div>
                    </div>
                  </div>
                </fieldset>
              </div>

              {/* Radio Buttons */}
              <div className="sm:col-span-2">
                <fieldset>
                  <legend className="text-sm font-semibold leading-6 text-slate-900">
                    Push Notifications
                  </legend>
                  <div className="mt-4 space-y-4">
                    <div className="flex items-center gap-x-3">
                      <input id="push-everything" name="push-notifications" type="radio" className="h-4 w-4 border-slate-300 text-indigo-600 focus:ring-indigo-600" />
                      <label htmlFor="push-everything" className="block text-sm font-medium leading-6 text-slate-900">
                        Everything
                      </label>
                    </div>
                    <div className="flex items-center gap-x-3">
                      <input id="push-email" name="push-notifications" type="radio" className="h-4 w-4 border-slate-300 text-indigo-600 focus:ring-indigo-600" />
                      <label htmlFor="push-email" className="block text-sm font-medium leading-6 text-slate-900">
                        Same as email
                      </label>
                    </div>
                  </div>
                </fieldset>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-x-4">
              <button type="button" className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50">
                Cancel
              </button>
              <button type="submit" className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>;
}