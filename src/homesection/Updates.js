// src/RbiNews.js
import React, { useEffect, useState } from "react";

const RbiNews = () => {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Example news items – you may replace this with a real API call
  const sampleNews = [
   
  {
    "id": 1,
    "title": "RBI launches digital currency retail sandbox",
    "date": "2025-10-08",
    "url": "https://www.reuters.com/world/india/indias-central-bank-launches-digital-currency-retail-sandbox-2025-10-08/"
  },
  {
    "id": 2,
    "title": "RBI sets lower digital deposit buffer for lenders, delays implementation",
    "date": "2025-04-21",
    "url": "https://www.reuters.com/sustainability/boards-policy-regulation/indian-central-bank-directs-banks-increase-run-off-rates-digital-deposits-2025-04-21/"
  },
  {
    "id": 3,
    "title": "RBI to transfer record dividend of Rs 2.69 lakh crore to central government for FY25",
    "date": "2025-05-23",
    "url": "https://timesofindia.indiatimes.com/business/india-business/rbi-to-transfer-record-dividend-of-rs-2-69-lakh-crore-to-central-government-for-fy25-27-4-up-from-last-year/articleshow/121365894.cms"
  },
  {
    "id": 4,
    "title": "RBI keeps repo rate unchanged at 6.5% for the sixth consecutive time",
    "date": "2025-08-09",
    "url": "https://economictimes.indiatimes.com/news/economy/policy/rbi-keeps-repo-rate-unchanged-at-6-5-percent-sixth-time-in-a-row/articleshow/122546789.cms"
  },
  {
    "id": 5,
    "title": "RBI introduces new rules to enhance digital lending transparency",
    "date": "2025-07-18",
    "url": "https://www.business-standard.com/finance/news/rbi-announces-new-rules-for-digital-lending-to-enhance-consumer-protection-125071800321_1.html"
  },
  {
    "id": 6,
    "title": "RBI unveils framework for green deposits to support sustainable finance",
    "date": "2025-03-10",
    "url": "https://www.thehindu.com/business/rbi-unveils-framework-for-green-deposits-to-support-sustainable-finance/article67903124.ece"
  },
  {
    "id": 7,
    "title": "RBI issues warning against unauthorized forex trading platforms",
    "date": "2025-02-14",
    "url": "https://www.moneycontrol.com/news/business/rbi-warns-against-unauthorized-forex-trading-platforms-12521459.html"
  },
  {
    "id": 8,
    "title": "RBI to introduce UPI for feature phones to boost digital inclusion",
    "date": "2025-06-01",
    "url": "https://www.livemint.com/news/india/rbi-to-launch-upi-service-for-feature-phones-11686453234587.html"
  },
  {
    "id": 9,
    "title": "RBI enhances limits for offline digital payments",
    "date": "2025-09-12",
    "url": "https://www.financialexpress.com/money/rbi-enhances-limits-for-offline-digital-payments-2025-09-12/3532451/"
  },
  {
    "id": 10,
    "title": "RBI Governor emphasizes inflation control as key monetary focus for FY26",
    "date": "2025-10-15",
    "url": "https://www.hindustantimes.com/business/rbi-governor-emphasizes-inflation-control-as-key-monetary-focus-for-fy26-101755150973268.html"
  }


  ];

  useEffect(() => {
    // Simulate fetch
    setTimeout(() => {
      try {
        setNewsItems(sampleNews);
        setLoading(false);
      } catch (err) {
        setError("Failed to load news");
        setLoading(false);
      }
    }, 1000);
  }, []);

  

  if (loading) {
    return <div style={styles.container}>Loading news…</div>;
  }

  if (error) {
    return <div style={styles.container}>Error: {error}</div>;
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>RBI Latest News</h2>
      <ul style={styles.list}>
        {newsItems.map(item => (
          <li key={item.id} style={styles.listItem}>
            <a href={item.url} target="_blank" rel="noopener noreferrer" style={styles.link}>
              <div style={styles.title}>{item.title}</div>
              <div style={styles.date}>{item.date}</div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    width: "500px",
    margin: "20px auto",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f9f9f9",
  },
  header: {
    textAlign: "center",
    color: "#003366",
    marginBottom: "20px",
  },
  list: {
    listStyleType: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    marginBottom: "15px",
    padding: "10px",
    backgroundColor: "#fff",
    borderRadius: "6px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    transition: "background-color 0.3s",
  },
  link: {
    textDecoration: "none",
    color: "inherit",
  },
  title: {
    fontSize: "16px",
    fontWeight: "bold",
    marginBottom: "5px",
    color: "#003366",
  },
  date: {
    fontSize: "14px",
    color: "#555",
  },
};

// Export for use
export default RbiNews;
