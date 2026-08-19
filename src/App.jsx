import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import About from "./Page/About";
import Courses from "./Page/Courses";
import Contact from "./Page/Contact";
import Signin from "./Page/SignIn";

import logoNextgen from "./assets/nav img/logo nextgen.jpg";
import allcode from "./assets/nav img/all code.png";
import Cplusplus from "./assets/nav img/C++.jpg";
import Java from "./assets/nav img/Java.jpg";
import Python from "./assets/nav img/Python.jpg";
import HTML from "./assets/nav img/HTML.jpg";

import Limheng from "./assets/Top Instructors/Limhemg.jpg";
import Gekeng from "./assets/Top Instructors/Gekeng.jpg";
import Chandy from "./assets/Top Instructors/Chandy.jpg";
import Pheakdey from "./assets/Top Instructors/Pheakdey.jpg";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const courses = [
    {
      img: Cplusplus,
      title: "C++ Programming",
      desc: "Learn the fundamentals of C++ programming language with hands-on projects.",
    },
    {
      img: Java,
      title: "Java Programming",
      desc: "Learn the fundamentals of Java programming language with hands-on projects.",
    },
    {
      img: Python,
      title: "Python Programming",
      desc: "Learn the fundamentals of Python programming language with hands-on projects.",
    },
    {
      img: HTML,
      title: "HTML Programming",
      desc: "Learn the fundamentals of HTML programming language with hands-on projects.",
    },
  ];

  const instructors = [
    {
      img: Limheng,
      name: "Lim Kimheng",
      bio: "The best instructor for Kotlin programming language.",
    },
    {
      img: Gekeng,
      name: "Lim Gekeng",
      bio: "The best instructor for C++ programming language.",
    },
    {
      img: Chandy,
      name: "Thea Chandy",
      bio: "The best instructor for Java programming language.",
    },
    {
      img: Pheakdey,
      name: "Mao Oudompheakdey",
      bio: "The best instructor for Python programming language.",
    },
  ];

  return (
    <>
      {/* =====================================================
          NAVBAR
      ====================================================== */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link to="/">
              <img
                src={logoNextgen}
                alt="NextGen Logo"
                className="h-10 w-10 rounded-full border-2 border-blue-200 object-contain shadow-lg sm:h-12 sm:w-12"
              />
            </Link>

            <Link
              to="/"
              className="text-lg font-bold tracking-tight sm:text-xl"
            >
              NextGen<span className="text-blue-600"> Coding</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 text-base font-medium text-gray-600 lg:flex">
            <Link to="/" className="transition hover:text-blue-700">
              Home
            </Link>
            <Link to="/about" className="transition hover:text-blue-600">
              About
            </Link>
            <Link to="/courses" className="transition hover:text-blue-600">
              Courses
            </Link>
            <Link to="/contact" className="transition hover:text-blue-600">
              Contact Us
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:block">
            <form onSubmit={(e) => e.preventDefault()} className="flex">
              <input
                type="text"
                placeholder="Search Courses..."
                className="w-48 rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </form>
          </div>

          {/* Sign In + Mobile Button */}
          <div className="flex items-center gap-4">
            <Link
              to="/signin"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Sign In
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 text-2xl text-gray-700 transition hover:text-blue-600 lg:hidden"
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>

        {/* =====================================================
            MOBILE MENU
        ====================================================== */}
        {isOpen && (
          <div className="border-t border-gray-100 bg-white px-6 py-4 shadow-lg lg:hidden">
            {/* Mobile Search */}
            <div className="mb-4 w-full md:hidden">
              <form onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Search Courses..."
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </form>
            </div>

            {/* Mobile Links */}
            <div className="flex flex-col space-y-3 font-medium text-gray-700">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="transition hover:text-blue-600"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setIsOpen(false)}
                className="transition hover:text-blue-600"
              >
                About
              </Link>
              <Link
                to="/courses"
                onClick={() => setIsOpen(false)}
                className="transition hover:text-blue-600"
              >
                Courses
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="transition hover:text-blue-600"
              >
                Contact Us
              </Link>
              <Link
                to="/signin"
                onClick={() => setIsOpen(false)}
                className="font-semibold text-blue-600"
              >
                Sign In
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================
          ROUTES
      ====================================================== */}
      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              {/* HERO SECTION */}
              <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 md:py-24">
                <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
                  {/* Hero Text */}
                  <div className="flex max-w-xl flex-col gap-4">
                    <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 md:text-6xl">
                      Code Your Future,
                      <br />
                      <span className="text-blue-600">
                        One Skill at a Time.
                      </span>
                    </h1>

                    <p className="text-base leading-relaxed text-gray-500 md:text-lg">
                      Start where you are, learn what matters, build real
                      projects, and grow into the developer you want to become.
                      Your future starts with what you choose to learn today.
                    </p>

                    {/* Hero Search */}
                    <form
                      onSubmit={(e) => e.preventDefault()}
                      className="mt-2 w-full max-w-md"
                    >
                      <div className="relative flex items-center overflow-hidden rounded-lg border border-gray-300 shadow-sm transition-all focus-within:ring-2 focus-within:ring-blue-600">
                        <input
                          type="text"
                          placeholder="What do you want to learn today?"
                          className="w-full bg-white py-3 pl-4 pr-24 text-sm text-gray-800 placeholder-gray-400 focus:outline-none md:text-base"
                        />
                        <button
                          type="submit"
                          className="absolute bottom-1 right-1 top-1 rounded-md bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                          Search
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Hero Image */}
                  <div className="flex w-full items-center justify-center lg:w-auto">
                    <img
                      src={allcode}
                      alt="Programming illustration"
                      className="h-auto w-full max-w-[450px] object-contain"
                    />
                  </div>
                </div>
              </section>

              {/* FEATURES SECTION */}
              <section className="bg-gray-50 px-6 py-16 lg:px-10">
                <div className="mx-auto max-w-7xl">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {/* Quality Lessons */}
                    <div className="flex flex-col items-start gap-4 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="h-6 w-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">
                        Quality Lessons
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-500">
                        Detailed lessons from basic to advanced levels, crafted
                        specifically by industry experts.
                      </p>
                    </div>

                    {/* Practical Experience */}
                    <div className="flex flex-col items-start gap-4 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="h-6 w-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">
                        Practical Experience
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-500">
                        Follow real-world examples and practice with hands-on
                        projects to reinforce your knowledge.
                      </p>
                    </div>

                    {/* Support Community */}
                    <div className="flex flex-col items-start gap-4 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="h-6 w-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1-4.5 0Z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">
                        Support Community
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-500">
                        Get continuous help and guidance from our community and
                        mentors whenever you need it.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* FEATURED COURSES */}
              <section
                className="mx-auto max-w-7xl px-6 py-16 lg:px-10"
                id="courses"
              >
                <div className="mb-8 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
                    Featured Courses
                  </h2>
                  <Link
                    to="/courses"
                    className="text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                  >
                    View All Courses →
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {courses.map((course, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <img
                        src={course.img}
                        alt={course.title}
                        className="h-48 w-full object-cover"
                      />
                      <div className="flex flex-grow flex-col justify-between p-6">
                        <div>
                          <h3 className="mb-2 text-xl font-bold text-gray-800">
                            {course.title}
                          </h3>
                          <p className="mb-4 text-sm text-gray-600">
                            {course.desc}
                          </p>
                        </div>
                        <Link
                          to="/courses"
                          className="self-start rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                          Learn More
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* INSTRUCTORS */}
              <section
                className="mx-auto max-w-7xl px-6 py-16 lg:px-10"
                id="instructors"
              >
                <h2 className="mb-8 text-2xl font-bold text-gray-900 md:text-3xl">
                  Top Instructors
                </h2>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {instructors.map((instructor, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <img
                        src={instructor.img}
                        alt={instructor.name}
                        className="h-48 w-full object-cover"
                      />
                      <div className="flex flex-grow flex-col justify-between p-6">
                        <div>
                          <h3 className="mb-2 text-xl font-bold text-gray-800">
                            {instructor.name}
                          </h3>
                          <p className="mb-4 text-sm text-gray-600">
                            {instructor.bio}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="self-start rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                          Click to see more
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          }
        />

        {/* OTHER PAGES */}
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>

      {/* =====================================================
          FOOTER
      ====================================================== */}
      <footer className="border-t border-gray-800 bg-[#111111] px-6 py-8 text-center text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center space-y-3">
          <p className="text-sm text-gray-300">
            © Mao Oudompheakdey. Designed with React JS & Firebase
          </p>

          <div className="flex items-center space-x-3 text-sm text-gray-300">
            <span className="font-semibold">Writer Information</span>

            <div className="flex items-center space-x-3">
              <a
                href="#facebook"
                className="transition-colors hover:text-blue-400"
                aria-label="Facebook"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href="#instagram"
                className="transition-colors hover:text-pink-400"
                aria-label="Instagram"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="#twitter"
                className="transition-colors hover:text-blue-300"
                aria-label="Twitter"
              >
                <FaTwitter size={16} />
              </a>
            </div>
          </div>
        </div>
      </footer>
      <Analytics />
    </>
  );
}

export default App;
