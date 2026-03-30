import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Button from "./components/Button";
import "./Home.css";

function Home({ user }) {
  const navigate = useNavigate();

  return (
    <div className="page">
      <Header />

      <main className="main-content">
        <div className="hero">
          <h1>
            A simple way to organize <br />
            your tasks and time
          </h1>
          <p>
            TaskPro helps you plan, track, and complete your daily work
            without stress. Clean. Focused. Productive.
          </p>

          {!user ? (
            <div className="actions">
              <Button onClick={() => navigate("/signup")}>
                Get Start with us
              </Button>
            </div>
          ) : (
            <div className="actions">
              <Button onClick={() => navigate("/create")}>
                Write a new task
              </Button>
              <Button variant="secondary" onClick={() => navigate("/manage")}>
                View your tasks
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home