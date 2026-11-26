import React from 'react'

export default function About() {
  return (
      <div className="py-16 bg-white">
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  <div className="md:5/12 lg:w-5/12">
                      <img
                          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80"
                          alt="About Coding"
                          className="rounded-xl"
                      />
                  </div>
                  <div className="md:7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          Passionate About Learning & Coding
                      </h2>
                      <p className="mt-6 text-gray-600">
                          We believe in the power of education and technology to transform lives. Our mission is to inspire, educate, and empower learners and developers to achieve their goals.
                      </p>
                      <p className="mt-4 text-gray-600">
                          Join our community and start your journey towards knowledge, creativity, and success!
                      </p>
                  </div>
              </div>
          </div>
      </div>
  );
}
