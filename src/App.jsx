import React, { useState } from "react";

function App() {
  const [data, setData] = useState([
    { date: "2022-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-02", views: 150, article: "Article 2" },
    { date: "2023-09-02", views: 120, article: "Article 3" },
    { date: "2020-09-03", views: 200, article: "Article 4" }
  ]);

  const sortByDate = () => {
    const sorted = [...data].sort((a, b) => {
      // First sort by date (descending)
      if (b.date > a.date) return 1;
      if (b.date < a.date) return -1;

      // If dates are same → sort by views (descending)
      return b.views - a.views;
    });

    setData(sorted);
  };

  const sortByViews = () => {
    const sorted = [...data].sort((a, b) => {
      // First sort by views (descending)
      if (b.views > a.views) return 1;
      if (b.views < a.views) return -1;

      // If views are same → sort by date (descending)
      return b.date.localeCompare(a.date) * -1;
    });

    setData(sorted);
  };

  return (
    <div>
      <h1>Date and Views Table</h1>

      <button onClick={sortByDate}>Sort by Date</button>
      <button onClick={sortByViews}>Sort by Views</button>

      <table border="1" cellPadding="10" style={{ marginTop: "15px" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Article</th>
            <th>Views</th>
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td>{row.date}</td>
              <td>{row.article}</td>
              <td>{row.views}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
