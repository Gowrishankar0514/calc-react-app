import React from "react";

const History = ({ history }) => {
  return (
    <div className="history-box">
      <h3>History</h3>

      {history.length === 0 && <p>No Data</p>}

      {history.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
};

export default History;
