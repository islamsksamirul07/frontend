import React from "react";
import "./NotFound.scss"; 
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="error-page text-center">
      <div className="container">
        <h2>
          Page Not Found
        </h2>
        <p>Oops! The page you are looking for doesn't exist.</p>
        <div className="action-btn">
          <Link to="/dashboard" className="btn btn-primary">
            Go to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
