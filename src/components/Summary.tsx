import React from "react";
import "./Summary.css";

interface SummaryProps {
  total: number;
}

const Summary: React.FC<SummaryProps> = ({ total }) => {
  return (
    <div className="summary-container">
      <h3>Purchase Summary</h3>
      <p>Total: ₱{total.toFixed(2)}</p>
    </div>
  );
};

export default Summary;
