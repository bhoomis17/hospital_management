import { useNavigate, useLocation } from "react-router-dom";
import { useRef, useState, useEffect } from "react";

import "../App.css";

function useCountUp(target, duration = 2000, triggered) {

  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!triggered) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [triggered, target, duration]);
  return count;
}
function StatsSection() {
  const ref = useRef(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTriggered(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const patients = useCountUp(10000, 2000, triggered);
  const doctors = useCountUp(500, 2000, triggered);
  const hospitals = useCountUp(120, 2000, triggered);
  const uptime = useCountUp(99, 2000, triggered);

  return (
    <div ref={ref} style={{
      background: "linear-gradient(135deg, #0ea5e9, #0284c7)",
      padding: "60px", display: "flex", justifyContent: "center",
      gap: "40px", flexWrap: "wrap", textAlign: "center"
    }}>
      {[
        { value: patients.toLocaleString() + "+", label: "Patients Registered" },
        { value: doctors + "+", label: "Doctors Connected" },
        { value: hospitals + "+", label: "Hospitals Onboard" },
        { value: uptime + ".9%", label: "Uptime Guaranteed" },
      ].map((s, i) => (
        <div key={i} style={{ color: "white", minWidth: "140px" }}>
          <div style={{ fontSize: "42px", fontWeight: "800", lineHeight: 1 }}>{s.value}</div>
          <div style={{ fontSize: "14px", opacity: 0.85, marginTop: "8px" }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}
function MainPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [toast, setToast] = useState(false);

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  
  useEffect(() => {
  if (location.state?.message) {
    setToast(true);
    navigate(location.pathname, { replace: true });
    setTimeout(() => setToast(false), 4000);
  }
}, [location, navigate]);

  const scrollToHome = () => {
    homeRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    aboutRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    contactRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <div className="navbar">
        <div className="logo">
  <img src="/w.png" alt="logo" className="logo-img" />
  <span>LifeKey</span>
</div>

        <div className="nav-links">
          <button onClick={scrollToHome}>Home</button>
          <button onClick={scrollToAbout}>About</button>
          <button onClick={scrollToContact}>Contact</button>
          <button onClick={() => navigate("/register")}>Register</button>
        </div>
      </div>
      <button onClick={() => navigate("/faq")}>FAQ</button>

      {/* ================= SUCCESS POPUP ================= */}
      {toast && (
  <div style={{
    position: "fixed", top: "24px", right: "24px",
    background: "#ffffff", border: "1px solid #bae6fd",
    borderLeft: "5px solid #0ea5e9",
    borderRadius: "14px", padding: "16px 22px",
    boxShadow: "0 8px 24px rgba(14,165,233,0.18)",
    zIndex: 9999, display: "flex", alignItems: "center", gap: "14px",
    animation: "slideIn 0.4s ease",
    fontFamily: "'Segoe UI', sans-serif", minWidth: "280px"
  }}>
    <div style={{
      width: "36px", height: "36px", borderRadius: "50%",
      background: "#e0f2fe", display: "flex",
      alignItems: "center", justifyContent: "center", fontSize: "18px"
    }}>✅</div>
    <div>
      <div style={{ fontWeight: "700", color: "#0c4a6e", fontSize: "14px" }}>Registration Successful</div>
      <div style={{ color: "#64748b", fontSize: "13px", marginTop: "2px" }}>Your ID has been sent to your email.</div>
    </div>
    <button onClick={() => setToast(false)} style={{
      background: "none", border: "none", color: "#94a3b8",
      fontSize: "18px", cursor: "pointer", marginLeft: "auto"
    }}>×</button>
    <style>{`@keyframes slideIn { from { opacity:0; transform:translateX(40px) } to { opacity:1; transform:translateX(0) } }`}</style>
  </div>
)}
      {/* ================= HERO SECTION ================= */}
      <div className="hero" ref={homeRef} style={{
  backgroundImage: 'url("/4.jpeg")',
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  position: "relative",
}}>
       <div className="hero-content" style={{ position: 'relative', zIndex: 1 }}>

  {/* LEFT TEXT */}
  <div className="hero-text">
    <div style={{
    background: "rgba(0,0,0,0.3)",
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center"
  }}></div>
    
    <h1>Secure Digital Health Identity</h1>
    
    <p>
      LifeKey provides instant access to emergency medical records,
      ensuring faster treatment and safer healthcare decisions.
    </p>

    <div className="hero-buttons">
      <button
        className="primary-btn"
        onClick={() => navigate("/patient/login")}
      >
        Patient Portal 👤

      </button>

      <button
        className="secondary-btn"
        onClick={() => navigate("/doctor/login")}
      >
        Doctor Portal 🩺
      </button>
    </div>
  </div>

  

</div>
</div>
{/* ================= STATS ================= */}
<StatsSection />

{/* ================= TESTIMONIALS ================= */}
<div style={{ background: "#ffffff", padding: "70px 60px", textAlign: "center", fontFamily: "'Segoe UI', sans-serif" }}>
  <p style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "2px", color: "#38bdf8", marginBottom: "10px" }}>WHAT PEOPLE SAY</p>
  <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#0c4a6e", marginBottom: "40px" }}>Trusted by Patients & Doctors</h2>
  <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap" }}>
    {[
      { name: "Priya S.", role: "Patient", initials: "PS", color: "#0ea5e9", stars: 5, text: "LifeKey saved my life during an emergency. The doctors had my full history instantly. I didn't have to say a word." },
      { name: "Dr. Ramesh K.", role: "Cardiologist", initials: "RK", color: "#0284c7", stars: 5, text: "As a doctor, having instant access to allergies and medications before treatment has completely changed how I handle emergencies." },
      { name: "Ananya M.", role: "Patient", initials: "AM", color: "#38bdf8", stars: 5, text: "Registration took 2 minutes. Now I feel safe knowing my records are always accessible no matter which hospital I go to." },
      { name: "Dr. Kavya T.", role: "General Physician", initials: "KT", color: "#0369a1", stars: 5, text: "LifeKey has reduced our ER paperwork by 60%. The system is fast, reliable and incredibly easy to use." },
    ].map((t, i) => (
      <div key={i}
        onMouseEnter={e => e.currentTarget.style.transform = "translateY(-6px)"}
        onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
        style={{
          background: "#f0f9ff", borderRadius: "20px", padding: "28px 24px",
          flex: 1, minWidth: "220px", maxWidth: "260px",
          border: "1px solid #e0f2fe", textAlign: "left",
          boxShadow: "0 4px 16px rgba(14,165,233,0.08)",
          transition: "transform 0.25s"
        }}>
        <div style={{ color: "#fbbf24", fontSize: "16px", marginBottom: "12px" }}>{"★".repeat(t.stars)}</div>
        <p style={{ color: "#334155", fontSize: "14px", lineHeight: "1.75", marginBottom: "20px" }}>"{t.text}"</p>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "42px", height: "42px", borderRadius: "50%",
            background: t.color, color: "white", display: "flex",
            alignItems: "center", justifyContent: "center",
            fontWeight: "700", fontSize: "13px"
          }}>{t.initials}</div>
          <div>
            <div style={{ fontWeight: "700", color: "#0c4a6e", fontSize: "14px" }}>{t.name}</div>
            <div style={{ color: "#64748b", fontSize: "12px" }}>{t.role}</div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
      {/* ================= FEATURES ================= */}
      <div className="features">
        <div className="card">
  <h3>🔒 Secure Records</h3>
  <p>
    All your medical records are securely stored in one centralized platform with advanced encryption.From prescriptions and lab reports to allergies and medical history, everything is accessible anytime, anywhere.Your data remains private and protected, ensuring complete control over who can view it.
  </p>
</div>

<div className="card">
  <h3>⚡ Emergency Access</h3>
  <p>
   
In emergency situations, every second matters. LifeKey allows authorized healthcare professionals to instantly access critical patient information such as blood group, allergies, and ongoing conditions.This ensures faster diagnosis, reduces treatment delays, and helps doctors make life-saving decisions efficiently.
  </p>
</div>

<div className="card">
  <h3>👨‍⚕️ Doctor Integration</h3>
  <p>
    LifeKey creates a seamless connection between patients and doctors by enabling real-time access to medical records. Doctors can review history, update treatment details, and communicate effectively,ensuring continuity of care and improved healthcare outcomes for every patient.
  </p>
</div>
    </div>

      {/* ================= ABOUT SECTION ================= */}
<div ref={aboutRef} style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f0f8ff" }}>

  <div style={{
    background: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
    padding: "70px 60px", textAlign: "center"
  }}>
    <span style={{
      background: "#0ea5e9", color: "white", borderRadius: "20px",
      padding: "6px 18px", fontSize: "13px", fontWeight: "600"
    }}>ABOUT US</span>
    <h2 style={{ fontSize: "42px", fontWeight: "800", color: "#0c4a6e", margin: "20px 0 16px" }}>
      About LifeKey
    </h2>
    <p style={{ fontSize: "17px", color: "#0369a1", maxWidth: "600px", margin: "0 auto", lineHeight: "1.7" }}>
      A secure digital health identity system built to make healthcare smarter, faster, and safer.
    </p>
  </div>

  <div style={{ display: "flex", gap: "40px", alignItems: "center", padding: "60px", background: "#ffffff", flexWrap: "wrap" }}>
    <div style={{ flex: 1, minWidth: "280px" }}>
      <p style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "2px", color: "#38bdf8", marginBottom: "10px" }}>WHAT WE DO</p>
      <h3 style={{ fontSize: "28px", fontWeight: "800", color: "#0c4a6e", marginBottom: "16px" }}>Instant Access to Health Records</h3>
      <p style={{ fontSize: "15px", color: "#475569", lineHeight: "1.8", marginBottom: "12px" }}>
        LifeKey enables hospitals and emergency professionals to instantly access patient medical records — eliminating delays that cost lives.
      </p>
      <p style={{ fontSize: "15px", color: "#475569", lineHeight: "1.8" }}>
        Patients register once and their complete health profile is securely stored, encrypted, and accessible in seconds during any emergency.
      </p>
    </div>
    <div style={{ flex: 1, minWidth: "280px", background: "#f0f9ff", borderRadius: "20px", padding: "32px", border: "1px solid #bae6fd" }}>
      {[
        { icon: "🏥", label: "Hospitals Connected", value: "500+" },
        { icon: "👥", label: "Patients Registered", value: "10,000+" },
        { icon: "⚡", label: "Emergency Access Time", value: "< 2 sec" },
        { icon: "🔒", label: "Data Encrypted", value: "100%" },
      ].map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: i < 3 ? "22px" : "0" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#e0f2fe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>{s.icon}</div>
          <div>
            <div style={{ fontSize: "20px", fontWeight: "800", color: "#0284c7" }}>{s.value}</div>
            <div style={{ fontSize: "13px", color: "#64748b" }}>{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  </div>

  <div style={{ padding: "60px", background: "#f0f8ff", textAlign: "center" }}>
    <p style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "2px", color: "#38bdf8", marginBottom: "10px" }}>OUR FOUNDATION</p>
    <h3 style={{ fontSize: "28px", fontWeight: "800", color: "#0c4a6e", marginBottom: "36px" }}>Mission, Vision & Values</h3>
    <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
      {[
        { icon: "🎯", title: "Our Mission", text: "Eliminate preventable deaths caused by inaccessible medical records during emergencies." },
        { icon: "👁️", title: "Our Vision", text: "A world where every patient's health identity is instantly accessible to any authorized professional, anywhere." },
        { icon: "💡", title: "Our Values", text: "Privacy, speed, transparency, and innovation — the four pillars behind every decision we make." },
      ].map((item, i) => (
        <div key={i}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-6px)"}
          onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          style={{ background: "#ffffff", borderRadius: "20px", padding: "32px 24px", flex: 1, minWidth: "200px", maxWidth: "280px", border: "1px solid #e0f2fe", textAlign: "left", boxShadow: "0 4px 20px rgba(14,165,233,0.08)", transition: "transform 0.2s" }}>
          <div style={{ width: "50px", height: "50px", borderRadius: "14px", background: "#e0f2fe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", marginBottom: "16px" }}>{item.icon}</div>
          <h4 style={{ color: "#0284c7", fontWeight: "700", marginBottom: "10px", fontSize: "16px" }}>{item.title}</h4>
          <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.7" }}>{item.text}</p>
        </div>
      ))}
    </div>
  </div>

  <div style={{ padding: "60px", background: "#ffffff", textAlign: "center" }}>
    <p style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "2px", color: "#38bdf8", marginBottom: "10px" }}>WHO WE SERVE</p>
    <h3 style={{ fontSize: "28px", fontWeight: "800", color: "#0c4a6e", marginBottom: "36px" }}>Built for Everyone in Healthcare</h3>
    <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
      {[
        { icon: "🧑‍⚕️", title: "Patients", points: ["Store complete medical history", "Control who accesses your data", "Get faster emergency treatment", "Never repeat your history again"] },
        { icon: "👨‍⚕️", title: "Doctors", points: ["Instant access to patient records", "View allergies before prescribing", "Real-time critical alerts", "Reduce paperwork and delays"] },
        { icon: "🏥", title: "Hospitals", points: ["Integrate with existing systems", "Reduce ER processing time", "Ensure data compliance", "Better patient outcomes"] },
      ].map((item, i) => (
        <div key={i} style={{ background: "#f0f9ff", borderRadius: "20px", padding: "32px 24px", flex: 1, minWidth: "200px", maxWidth: "280px", border: "1px solid #bae6fd", boxShadow: "0 4px 20px rgba(14,165,233,0.08)" }}>
          <div style={{ fontSize: "34px", marginBottom: "12px" }}>{item.icon}</div>
          <h4 style={{ color: "#0284c7", fontWeight: "700", marginBottom: "14px", fontSize: "17px" }}>{item.title}</h4>
          {item.points.map((pt, j) => (
            <div key={j} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", textAlign: "left" }}>
              <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#0ea5e9", flexShrink: 0 }} />
              <span style={{ color: "#475569", fontSize: "13px" }}>{pt}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>

</div>

      {/* ================= CONTACT SECTION ================= */}
      <div className="contact-section" ref={contactRef}>
        <div className="contact-overlay">
          <h2>Contact Us</h2>
          <p>Email: support@lifekey.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: Chennai, Tamil Nadu, India</p>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <p>© 2026 LifeKey. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default MainPage;

