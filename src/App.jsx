import { useState } from 'react';
import './App.css';

const faqs = [
  {
    id: 1,
    question: "What is React?",
    answer: "React is a JavaScript library for building user interfaces. It helps us create fast and dynamic web apps."
  },
  {
    id: 2,
    question: "Why do we use useState?",
    answer: "useState is used to remember and change data on the screen. For example, opening and closing FAQ answers."
  },
  {
    id: 3,
    question: "What is the difference between React and Next.js?",
    answer: "React is just the library. Next.js is a full framework built on React that gives us better performance, routing, and SEO."
  },
  {
    id: 4,
    question: "How do I deploy my React app?",
    answer: "You can deploy it for free on Vercel or Netlify in just 1 click from GitHub."
  }
];

function App() {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-light py-5">
      <div className="container">
        <nav className="primary-navbar mb-5">
          <h1 className="text-center display-5 fw-bold">Frequently Asked Questions</h1>
        </nav>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {faqs.map((faq) => (
              <div key={faq.id} id={`faq-card-${faq.id}`} className="card faq-card mb-3 shadow-sm border-0">
                <div
                  className="card-header bg-white d-flex justify-content-between align-items-center pointer"
                  onClick={() => toggleFAQ(faq.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <h5 className="mb-0 fw-semibold">{faq.question}</h5>
                  <span className="fs-4 text-primary">
                    {openId === faq.id ? '−' : '+'}
                  </span>
                </div>

                <div
                  className={`collapse ${openId === faq.id ? 'show' : ''}`}
                  style={{
                    transition: 'all 0.3s ease',
                    overflow: 'hidden'
                  }}
                >
                  <div className="card-body bg-light">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
