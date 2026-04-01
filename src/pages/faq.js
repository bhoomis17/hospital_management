import { useState } from "react";

const faqs = [
  { q: "What is LifeKey?", a: "LifeKey is a secure digital health identity platform that gives emergency professionals instant access to patient medical records." },
  { q: "Who can access my medical records?", a: "Only authorized doctors and emergency professionals with verified LifeKey accounts can access your records." },
  { q: "Is my data safe?", a: "Yes. All data is end-to-end encrypted and stored securely. We follow the highest healthcare data privacy standards." },
  { q: "How do I register as a patient?", a: "Click the Register button on the top right, select Patient, fill in your details and you're done in under 2 minutes." },
  { q: "Can doctors update my records?", a: "Yes. Verified doctors can add new diagnoses, prescriptions, and notes to your profile after each visit." },
  { q: "What happens in an emergency?", a: "Emergency professionals can instantly pull up your full health profile — allergies, blood type, medications — in under 2 seconds." },
  { q: "Is LifeKey free for patients?", a: "Yes, LifeKey is completely free for patients. Hospital and clinic integrations may have separate pricing." },
  { q: "Can I delete my account?", a: "Yes. You can request full data deletion from your patient dashboard at any time." },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f0f8ff", minHeight: "100vh" }}>

      {/* HERO */}
      <div style={{
        background: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
        padding: "70px 60px", textAlign: "center"
      }}>
        <span style={{
          background: "#0ea5e9", color: "white", borderRadius: "20px",
          padding: "6px 18px", fontSize: "13px", fontWeight: "600"
        }}>FAQ</span>
        <h1 style={{ fontSize: "42px", fontWeight: "800", color: "#0c4a6e", margin: "20px 0 14px" }}>
          Frequently Asked Questions
        </h1>
        <p style={{ fontSize: "17px", color: "#0369a1", maxWidth: "520px", margin: "0 auto", lineHeight: "1.7" }}>
          Everything you need to know about LifeKey. Can't find an answer? Contact us.
        </p>
      </div>

      {/* FAQ LIST */}
      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "60px 24px" }}>
        {faqs.map((faq, i) => (
          <div key={i} onClick={() => toggle(i)} style={{
            background: "#ffffff", borderRadius: "16px", marginBottom: "14px",
            border: `1px solid ${openIndex === i ? "#7dd3fc" : "#e0f2fe"}`,
            boxShadow: openIndex === i ? "0 4px 20px rgba(14,165,233,0.1)" : "none",
            cursor: "pointer", overflow: "hidden",
            transition: "all 0.2s"
          }}>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "20px 24px"
            }}>
              <span style={{ fontWeight: "600", color: "#0c4a6e", fontSize: "15px" }}>{faq.q}</span>
              <span style={{
                fontSize: "22px", color: "#0ea5e9", fontWeight: "300",
                transform: openIndex === i ? "rotate(45deg)" : "rotate(0deg)",
                transition: "transform 0.3s"
              }}>+</span>
            </div>
            {openIndex === i && (
              <div style={{
                padding: "0 24px 20px", color: "#475569",
                fontSize: "15px", lineHeight: "1.75",
                borderTop: "1px solid #e0f2fe"
              }}>
                <p style={{ paddingTop: "16px", margin: 0 }}>{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* BOTTOM CTA */}
      <div style={{
        background: "linear-gradient(135deg, #0ea5e9, #0284c7)",
        padding: "50px", textAlign: "center", color: "white"
      }}>
        <h3 style={{ fontSize: "26px", fontWeight: "800", marginBottom: "12px" }}>
          Still have questions?
        </h3>
        <p style={{ opacity: 0.9, marginBottom: "24px", fontSize: "15px" }}>
          Our support team is available 24/7 to help you.
        </p>
        <a href="/contact" style={{
          background: "white", color: "#0284c7", borderRadius: "50px",
          padding: "12px 32px", fontWeight: "700", fontSize: "15px",
          textDecoration: "none", display: "inline-block"
        }}>Contact Us</a>
      </div>

    </div>
  );
}

export default FAQ;