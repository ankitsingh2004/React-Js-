import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-200 flex flex-col justify-between">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 py-12 px-4">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            <span className="text-orange-700">Empower Your Mind</span>
            <br />
            with <span className="text-blue-600">Education</span> &amp;{" "}
            <span className="text-green-600">Coding</span>
          </h1>
          <p className="text-lg text-gray-700">
            Unlock endless possibilities with the right knowledge and creative
            mindset.
            <br />
            Whether you’re a student, developer, or lifelong learner, stay
            motivated and keep building your dreams!
          </p>
          <Link
            to="/about"
            className="inline-block bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold text-lg shadow hover:bg-orange-600 transition"
          >
            Learn More
          </Link>
        </div>
        <div className="flex-1 flex flex-col md:flex-row gap-6 items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80"
            alt="Coding"
            className="w-40 h-40 object-cover rounded-xl shadow-lg border-4 border-orange-200"
          />
          <img
            src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=400&q=80"
            alt="Education"
            className="w-40 h-40 object-cover rounded-xl shadow-lg border-4 border-orange-200"
          />
          <img
            src="https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=80"
            alt="Motivation"
            className="w-40 h-40 object-cover rounded-xl shadow-lg border-4 border-orange-200"
          />
        </div>
      </section>

      {/* MOTIVATIONAL QUOTE */}
      <section className="bg-white py-10 shadow-inner">
        <h2 className="text-center text-2xl md:text-4xl font-semibold text-orange-700">
          “Education is the passport to the future, for tomorrow belongs to
          those who prepare for it today.”
        </h2>
        <p className="text-center text-lg text-gray-600 mt-4">
          Keep learning. Keep coding. Keep growing.
        </p>
      </section>

      {/* FEATURED COURSES */}
      <section className="max-w-7xl mx-auto py-12 px-4">
        <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Featured Courses
        </h3>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80"
              alt="Web Dev"
              className="w-24 h-24 rounded-full mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">Web Development</h4>
            <p className="text-gray-600 text-center mb-4">
              Learn HTML, CSS, JavaScript, React and build amazing websites from
              scratch.
            </p>
            <Link
              to="/about"
              className="text-orange-700 font-semibold hover:underline"
            >
              Explore
            </Link>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
            <img
              src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
              alt="Python"
              className="w-24 h-24 rounded-full mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">Python Programming</h4>
            <p className="text-gray-600 text-center mb-4">
              Master Python from basics to advanced, including data science and
              automation.
            </p>
            <Link
              to="/about"
              className="text-orange-700 font-semibold hover:underline"
            >
              Explore
            </Link>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80"
              alt="AI"
              className="w-24 h-24 rounded-full mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">
              AI & Machine Learning
            </h4>
            <p className="text-gray-600 text-center mb-4">
              Dive into the world of AI, ML, and deep learning with hands-on
              projects.
            </p>
            <Link
              to="/about"
              className="text-orange-700 font-semibold hover:underline"
            >
              Explore
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-12 shadow-inner">
        <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
          What Learners Say
        </h3>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center max-w-4xl mx-auto">
          <div className="bg-orange-50 rounded-xl p-6 shadow flex-1">
            <p className="text-gray-700 italic">
              "This platform ignited my passion for coding. The courses are easy
              to follow and the community is super helpful!"
            </p>
            <div className="mt-4 flex items-center gap-3">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="User1"
                className="w-10 h-10 rounded-full"
              />
              <span className="font-semibold text-gray-900">Amit Sharma</span>
            </div>
          </div>
          <div className="bg-orange-50 rounded-xl p-6 shadow flex-1">
            <p className="text-gray-700 italic">
              "I learned web development from scratch and landed my first
              internship. Highly recommended for students!"
            </p>
            <div className="mt-4 flex items-center gap-3">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="User2"
                className="w-10 h-10 rounded-full"
              />
              <span className="font-semibold text-gray-900">Priya Singh</span>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SUBSCRIPTION */}
      <section className="max-w-2xl mx-auto py-12 px-4">
        <div className="bg-orange-100 rounded-xl shadow-lg p-8 flex flex-col items-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Subscribe to our Newsletter
          </h3>
          <p className="text-gray-700 mb-4 text-center">
            Get the latest updates, tips, and resources on education, coding,
            and motivation delivered to your inbox.
          </p>
          {subscribed ? (
            <div className="text-green-700 font-semibold">
              Thank you for subscribing!
            </div>
          ) : (
            <form
              className="flex flex-col sm:flex-row gap-3 w-full justify-center"
              onSubmit={handleSubscribe}
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="px-4 py-2 rounded-lg border border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="bg-orange-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-800 transition"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
