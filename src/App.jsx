import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { FaTasks, FaBell, FaChartLine } from "react-icons/fa";
import { FaCheckCircle, FaUsers, FaRocket } from "react-icons/fa";
import "./App.css";

function App() {
  return (
    <div className="text-light" style={{ backgroundColor: "#122440ff" }}>
      <Header />
      <Features />
      <Reviews />
      <Pricing />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div className="text-center text-light pt-5 pb-5">
      <h1>TaskFlow</h1>
      <p>Tool that helps people organize their tasks </p>
      <button className="btn btn-primary text-light ">View More</button>
    </div>
  );
}

function Features() {
  return (
    <div className="container py-5 mt-5">
      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <div
            className="mb-3 d-flex justify-content-center align-items-center mx-auto rounded-circle shadow"
            style={{ width: 70, height: 70, background: "#f0f4ff" }}
          >
            <FaTasks size={36} color="#0d6efd" />
          </div>
          <h5 className="mt-3">Easy Task Management</h5>
          <p className="">
            Organize, prioritize, and track your tasks with a simple and
            intuitive interface.
          </p>
        </div>
        <div className="col-md-4 mb-4">
          <div
            className="mb-3 d-flex justify-content-center align-items-center mx-auto rounded-circle shadow"
            style={{ width: 70, height: 70, background: "#f0f4ff" }}
          >
            <FaBell size={36} color="#0d6efd" />
          </div>
          <h5 className="mt-3">Reminders & Notifications</h5>
          <p className="">
            Never miss a deadline with customizable reminders and timely
            notifications.
          </p>
        </div>
        <div className="col-md-4 mb-4">
          <div
            className="mb-3 d-flex justify-content-center align-items-center mx-auto rounded-circle shadow"
            style={{ width: 70, height: 70, background: "#f0f4ff" }}
          >
            <FaChartLine size={36} color="#0d6efd" />
          </div>
          <h5 className="mt-3">Progress Tracking</h5>
          <p className="">
            Visualize your productivity and track your progress over time.
          </p>
        </div>
      </div>
    </div>
  );
}

function Reviews() {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">What Our Users Say</h2>
      <div
        id="reviewsCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div
              className="card h-100 shadow-sm mx-auto"
              style={{ maxWidth: 400 }}
            >
              <div className="card-body text-center">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="Alex P."
                  className="rounded-circle mb-3"
                  style={{ width: 60, height: 60, objectFit: "cover" }}
                />
                <div className="mb-2" style={{ color: "#ffc107" }}>
                  ★★★★★
                </div>
                <p className="card-text mt-2">
                  "TaskFlow has completely changed the way I organize my day.
                  The reminders keep me on track!"
                </p>
                <h6 className="card-subtitle text-muted mt-3">— Alex P.</h6>
                <div className="mt-3">
                  <span className="badge bg-success me-2">
                    +30% Productivity
                  </span>
                  <span className="badge bg-primary">Daily User</span>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div
              className="card h-100 shadow-sm mx-auto"
              style={{ maxWidth: 400 }}
            >
              <div className="card-body text-center">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="Jamie L."
                  className="rounded-circle mb-3"
                  style={{ width: 60, height: 60, objectFit: "cover" }}
                />
                <div className="mb-2" style={{ color: "#ffc107" }}>
                  ★★★★☆
                </div>
                <p className="card-text mt-2">
                  "I love the simple interface and how easy it is to track my
                  progress. Highly recommended!"
                </p>
                <h6 className="card-subtitle text-muted mt-3">— Jamie L.</h6>
                <div className="mt-3">
                  <span className="badge bg-success me-2">
                    +20 Tasks Completed
                  </span>
                  <span className="badge bg-primary">Weekly User</span>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div
              className="card h-100 shadow-sm mx-auto"
              style={{ maxWidth: 400 }}
            >
              <div className="card-body text-center">
                <img
                  src="https://randomuser.me/api/portraits/men/65.jpg"
                  alt="Morgan S."
                  className="rounded-circle mb-3"
                  style={{ width: 60, height: 60, objectFit: "cover" }}
                />
                <div className="mb-2" style={{ color: "#ffc107" }}>
                  ★★★★★
                </div>
                <p className="card-text mt-2">
                  "The notifications help me never miss a deadline. TaskFlow is
                  a must-have tool."
                </p>
                <h6 className="card-subtitle text-muted mt-3">— Morgan S.</h6>
                <div className="mt-3">
                  <span className="badge bg-success me-2">
                    100% Deadlines Met
                  </span>
                  <span className="badge bg-primary">Pro User</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#reviewsCarousel"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#reviewsCarousel"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

function Pricing() {
  return (
    <div className="container py-5" id="pricing">
      <h2 className="text-center mb-4">Pricing</h2>
      <div className="row justify-content-center">
        <div
          className="col-md-4 mb-4"
          style={{ animation: "fadeInUp 0.7s 0.1s both" }}
        >
          <div className="card h-100 shadow-lg border-0 pricing-card position-relative overflow-hidden">
            <div className="card-body text-center">
              <div className="mb-3">
                <FaUsers size={40} color="#0d6efd" />
              </div>
              <h5 className="card-title fw-bold">Free</h5>
              <h6 className="card-price mb-3 display-6">
                $0
                <span className="text-muted fs-6">/mo</span>
              </h6>
              <ul
                className="list-unstyled mb-4 text-start mx-auto"
                style={{ maxWidth: 220 }}
              >
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  Basic Task Management
                </li>
                <li>
                  <FaCheckCircle className="text-success me-2" />1 Project
                </li>
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  Email Support
                </li>
              </ul>
              <button className="btn btn-outline-primary w-100">
                Get Started
              </button>
            </div>
          </div>
        </div>
        <div
          className="col-md-4 mb-4"
          style={{ animation: "fadeInUp 0.7s 0.3s both" }}
        >
          <div className="card h-100 shadow-lg border-primary pricing-card position-relative overflow-hidden scale-on-hover">
            <div
              className="position-absolute top-0 end-0 bg-primary text-white px-3 py-1 rounded-bottom-start fw-bold"
              style={{ fontSize: "0.95rem" }}
            >
              Most Popular
            </div>
            <div className="card-body text-center">
              <div className="mb-3">
                <FaRocket size={40} color="#0d6efd" />
              </div>
              <h5 className="card-title fw-bold">Pro</h5>
              <h6 className="card-price mb-3 display-6">
                $9
                <span className="text-muted fs-6">/mo</span>
              </h6>
              <ul
                className="list-unstyled mb-4 text-start mx-auto"
                style={{ maxWidth: 220 }}
              >
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  Unlimited Tasks
                </li>
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  10 Projects
                </li>
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  Reminders & Notifications
                </li>
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  Priority Support
                </li>
              </ul>
              <button className="btn btn-primary w-100">Upgrade</button>
            </div>
          </div>
        </div>
        <div
          className="col-md-4 mb-4"
          style={{ animation: "fadeInUp 0.7s 0.5s both" }}
        >
          <div className="card h-100 shadow-lg border-0 pricing-card position-relative overflow-hidden">
            <div className="card-body text-center">
              <div className="mb-3">
                <FaUsers size={40} color="#0d6efd" />
              </div>
              <h5 className="card-title fw-bold">Team</h5>
              <h6 className="card-price mb-3 display-6">
                $29
                <span className="text-muted fs-6">/mo</span>
              </h6>
              <ul
                className="list-unstyled mb-4 text-start mx-auto"
                style={{ maxWidth: 220 }}
              >
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  Team Collaboration
                </li>
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  Unlimited Projects
                </li>
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  Advanced Analytics
                </li>
                <li>
                  <FaCheckCircle className="text-success me-2" />
                  Dedicated Support
                </li>
              </ul>
              <button className="btn btn-outline-primary w-100">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-dark text-light py-5 mt-5 border-top">
      <div className="container">
        <div className="row align-items-center mb-3">
          <div className="col-md-6 mb-3 mb-md-0">
            <h5 className="fw-bold mb-2">TaskFlow</h5>
            <p className="mb-1" style={{ maxWidth: 350 }}>
              Empowering productivity with simple, effective task management for
              individuals and teams.
            </p>
            <div>
              <span className="me-2">Contact:</span>
              <a
                href="mailto:support@taskflow.com"
                className="text-light me-3 text-decoration-underline"
              >
                support@taskflow.com
              </a>
              <a
                href="tel:+1234567890"
                className="text-light text-decoration-underline"
              >
                +1 234 567 890
              </a>
            </div>
          </div>
          <div className="col-md-3 mb-3 mb-md-0">
            <h6 className="fw-bold mb-2">Quick Links</h6>
            <ul className="list-unstyled mb-0">
              <li>
                <a href="#features" className="text-light text-decoration-none">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-light text-decoration-none">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-light text-decoration-none">
                  Reviews
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-3 text-md-end">
            <h6 className="fw-bold mb-2">Follow Us</h6>
            <a
              href="https://twitter.com/"
              className="text-light me-3 fs-5"
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-twitter"></i>
            </a>
            <a
              href="https://facebook.com/"
              className="text-light me-3 fs-5"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-facebook"></i>
            </a>
            <a
              href="https://instagram.com/"
              className="text-light fs-5"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-instagram"></i>
            </a>
          </div>
        </div>
        <div
          className="text-center pt-3 border-top"
          style={{ fontSize: "0.95rem" }}
        >
          <small>
            &copy; {new Date().getFullYear()} TaskFlow. All rights reserved. |
            Designed by Yousef Wael
          </small>
        </div>
      </div>
    </footer>
  );
}
export default App;
