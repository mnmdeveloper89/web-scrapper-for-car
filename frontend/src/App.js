import React, { useState, useEffect } from 'react';

const ScrapedData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch data from Django API
    fetch('http://127.0.0.1:8000/api/scrape/')  // Uveri se da Django server radi na portu 8000
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log("Fetched data:", data);  // Dodaj console.log da vidiš podatke
        setData(data.data);  // Pretpostavljamo da je struktura data.data
        setLoading(false);
      })
      .catch(error => {
        console.error('There was an error!', error);
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <h1>Scraped Data</h1>
      <ul>
        {data.vozila && data.vozila.map((item, index) => (
          <li key={index}>
            <h2>{item.title}</h2>
            <p>Price: {item.price}</p>
            <p>Mileage: {item.mileage}</p>
            <img src={item.image} alt={item.title} />
          </li>
        ))}
      </ul>
      <ul>
        {data.autobum && data.autobum.map((item, index) => (
          <li key={index}>
            <h2>{item.title}</h2>
            <p>Price: {item.price}</p>
            <img src={item.image} alt={item.title} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ScrapedData;
