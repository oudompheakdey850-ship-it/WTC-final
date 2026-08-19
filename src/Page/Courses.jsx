import Cplusplus from "../assets/nav img/C++.jpg";
import Java from "../assets/nav img/Java.jpg";
import Python from "../assets/nav img/Python.jpg";
import HTML from "../assets/nav img/HTML.jpg";
import ReactJS from "../assets/nav img/React JS.jpg";
import JavaScript from "../assets/nav img/Javascript.jpg";
import TypeScript from "../assets/nav img/TypeScript.jpg";
import Node from "../assets/nav img/Node.jpg";
import SQL from "../assets/nav img/SQL & Database Design.jpg";
import PHP from "../assets/nav img/PHP & MySQL Web Apps.jpg";
import Kotlin from "../assets/nav img/Kotlin Mobile.jpg";
import Swift from "../assets/nav img/Swift iOS.jpg";
import Flutter from "../assets/nav img/Flutter.jpg";
import Data from "../assets/nav img/Data Structures & Algorithms.jpg";
import Machine from "../assets/nav img/Machine Learning.jpg";
import Cybersecurity from "../assets/nav img/Cybersecurity.jpg";
export default function Courses() {
  const allCourses = [
    {
      img: Cplusplus,
      title: "C++ Programming",
      desc: "Master memory management, object-oriented programming, and core algorithms with hands-on C++ projects.",
      level: "Beginner to Advanced",
      duration: "8 Weeks",
    },
    {
      img: Java,
      title: "Java Programming",
      desc: "Learn robust object-oriented software engineering principles and build enterprise-ready applications using Java.",
      level: "Intermediate",
      duration: "8 Weeks",
    },
    {
      img: Python,
      title: "Python Programming",
      desc: "Explore clean syntax, data structures, automation, and practical application logic with Python.",
      level: "Beginner Friendly",
      duration: "6 Weeks",
    },
    {
      img: HTML,
      title: "HTML & Web Fundamentals",
      desc: "Understand structural markup, modern styling foundations, and how to build responsive web pages from scratch.",
      level: "Beginner",
      duration: "4 Weeks",
    },
    {
      // Use Python image until you have a JavaScript image
      img: JavaScript,
      title: "JavaScript Essentials",
      desc: "Learn modern ES6+ syntax, DOM manipulation, asynchronous programming, and interactive client-side web behavior.",
      level: "Beginner to Intermediate",
      duration: "6 Weeks",
    },
    {
      img: TypeScript,
      title: "Advanced TypeScript",
      desc: "Scale your JavaScript applications safely with static typing, interfaces, generics, and advanced configuration.",
      level: "Intermediate",
      duration: "5 Weeks",
    },
    {
      img: ReactJS,
      title: "React JS Development",
      desc: "Build dynamic single-page applications using components, hooks, state management, and modern routing.",
      level: "Intermediate",
      duration: "8 Weeks",
    },
    {
      img: Node,
      title: "Node.js & Express Backend",
      desc: "Build scalable server-side applications, RESTful APIs, and handle secure database integrations using Node.js.",
      level: "Intermediate",
      duration: "7 Weeks",
    },
    {
      img: SQL,
      title: "SQL & Database Design",
      desc: "Learn relational database architecture, complex SQL queries, indexing, stored procedures, and data normalization.",
      level: "Beginner to Intermediate",
      duration: "5 Weeks",
    },
    {
      img: PHP,
      title: "PHP & MySQL Web Apps",
      desc: "Create dynamic server-rendered websites and content management systems using core PHP and MySQL databases.",
      level: "Beginner to Intermediate",
      duration: "6 Weeks",
    },
    {
      img: Kotlin,
      title: "Kotlin Mobile Development",
      desc: "Build native modern Android applications using Kotlin, Jetpack Compose, and robust architectural patterns.",
      level: "Intermediate",
      duration: "8 Weeks",
    },
    {
      img: Swift,
      title: "Swift iOS Development",
      desc: "Create sleek native iPhone and iPad applications using Swift, SwiftUI, and Apple ecosystem frameworks.",
      level: "Intermediate",
      duration: "8 Weeks",
    },
    {
      img: Flutter,
      title: "Flutter Cross-Platform Apps",
      desc: "Develop natively compiled applications for mobile, web, and desktop from a single codebase using Dart and Flutter.",
      level: "Intermediate",
      duration: "7 Weeks",
    },
    {
      img: Data,
      title: "Data Structures & Algorithms",
      desc: "Master essential computer science fundamentals, sorting algorithms, trees, graphs, and problem-solving techniques.",
      level: "Advanced",
      duration: "10 Weeks",
    },
    {
      img: Machine,
      title: "Machine Learning with Python",
      desc: "Dive into data analysis, regression models, classification algorithms, and neural networks using Scikit-Learn and Pandas.",
      level: "Advanced",
      duration: "9 Weeks",
    },
    {
      img: Cybersecurity,
      title: "Cybersecurity Fundamentals",
      desc: "Understand network security, vulnerability assessments, encryption principles, and ethical hacking basics.",
      level: "Intermediate",
      duration: "6 Weeks",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 min-h-[70vh]">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Explore All Courses
        </h1>

        <p className="text-gray-600 text-base max-w-2xl">
          Choose from our 20 industry-standard programming and tech courses
          designed to take you from absolute beginner to a confident
          professional developer.
        </p>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {allCourses.map((course, idx) => (
          <div
            key={idx}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Course Image */}
            <img
              src={course.img}
              alt={course.title}
              className="h-48 w-full object-cover"
            />

            {/* Course Content */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                {/* Level & Duration */}
                <div className="flex items-center justify-between mb-2 text-xs font-semibold text-blue-600">
                  <span>{course.level}</span>
                  <span>{course.duration}</span>
                </div>

                {/* Title */}
                <h3 className="mb-2 text-xl font-bold text-gray-800">
                  {course.title}
                </h3>

                {/* Description */}
                <p className="mb-4 text-gray-600 text-sm leading-relaxed">
                  {course.desc}
                </p>
              </div>

              {/* Button */}
              <button className="self-start rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700 text-sm">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
