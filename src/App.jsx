import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>Student</h2>
        <nav>
          <a href="#">Courses</a>
          <a href="#">Marks</a>
          <a href="#">Notifications</a>
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">Welcome, Student 👋</header>

        <section className="cards">
          <div className="card">Courses: 5</div>
          <div className="card">Marks: View</div>
          <div className="card">New Alerts: 2</div>
        </section>

        <section className="panel">
          <h3>Recent Activity</h3>
          <ul>
            <li>New assignment posted</li>
            <li>Math quiz graded</li>
            <li>Upcoming project deadline</li>
          </ul>
        </section>
      </div>
    </div>
  );
}