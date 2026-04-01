function About() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f0f8ff", minHeight: "100vh" }}>

      {/* ── HERO BANNER ── */}
      <div style={{
        background: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
        padding: "80px 60px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: "-60px", left: "-60px",
          width: "250px", height: "250px", borderRadius: "50%",
          background: "rgba(56,189,248,0.15)"
        }} />
        <div style={{
          position: "absolute", bottom: "-60px", right: "-60px",
          width: "200px", height: "200px", borderRadius: "50%",
          background: "rgba(14,165,233,0.15)"
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <span style={{
            background: "#0ea5e9", color: "white", borderRadius: "20px",
            padding: "6px 18px", fontSize: "13px", fontWeight: "600",
            letterSpacing: "1px"
          }}>ABOUT US</span>
          <h1 style={{
            fontSize: "48px", fontWeight: "800", color: "#0c4a6e",
            margin: "20px 0 16px"
          }}>About LifeKey</h1>
          <p style={{
            fontSize: "18px", color: "#0369a1", maxWidth: "620px",
            margin: "0 auto", lineHeight: "1.7"
          }}>
            A secure digital health identity system built to make healthcare
            smarter, faster, and safer through digital innovation.
          </p>
        </div>
      </div>

      {/* ── WHAT IS LIFEKEY ── */}
      <div style={{
        display: "flex", gap: "40px", alignItems: "center",
        padding: "70px 60px", background: "#ffffff", flexWrap: "wrap"
      }}>
        <div style={{ flex: 1, minWidth: "280px" }}>
          <p style={{
            fontSize: "12px", fontWeight: "700", letterSpacing: "2px",
            color: "#38bdf8", marginBottom: "10px"
          }}>WHAT WE DO</p>
          <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#0c4a6e", marginBottom: "18px" }}>
            Instant Access to Health Records
          </h2>
          <p style={{ fontSize: "16px", color: "#475569", lineHeight: "1.8", marginBottom: "14px" }}>
            LifeKey enables hospitals and emergency professionals to instantly
            access patient medical records — eliminating delays that cost lives.
          </p>
          <p style={{ fontSize: "16px", color: "#475569", lineHeight: "1.8" }}>
            Patients register once and their complete health profile is securely
            stored, encrypted, and accessible in seconds during any emergency.
          </p>
        </div>
        <div style={{
          flex: 1, minWidth: "280px", background: "#f0f9ff",
          borderRadius: "20px", padding: "36px", border: "1px solid #bae6fd"
        }}>
          {[
            { icon: "🏥", label: "Hospitals Connected", value: "500+" },
            { icon: "👥", label: "Patients Registered", value: "10,000+" },
            { icon: "⚡", label: "Avg. Emergency Access Time", value: "< 2 sec" },
            { icon: "🔒", label: "Data Encrypted", value: "100%" },
          ].map((s, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "16px",
              marginBottom: i < 3 ? "24px" : "0"
            }}>
              <div style={{
                width: "50px", height: "50px", borderRadius: "14px",
                background: "#e0f2fe", display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: "22px"
              }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: "22px", fontWeight: "800", color: "#0284c7" }}>{s.value}</div>
                <div style={{ fontSize: "13px", color: "#64748b" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MISSION VISION VALUES ── */}
      <div style={{ padding: "70px 60px", background: "#f0f8ff", textAlign: "center" }}>
        <p style={{
          fontSize: "12px", fontWeight: "700", letterSpacing: "2px",
          color: "#38bdf8", marginBottom: "10px"
        }}>OUR FOUNDATION</p>
        <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#0c4a6e", marginBottom: "40px" }}>
          Mission, Vision & Values
        </h2>
        <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            {
              icon: "🎯", title: "Our Mission",
              text: "Eliminate preventable deaths caused by inaccessible medical records during emergencies."
            },
            {
              icon: "👁️", title: "Our Vision",
              text: "A world where every patient's health identity is instantly accessible to any authorized professional, anywhere."
            },
            {
              icon: "💡", title: "Our Values",
              text: "Privacy, speed, transparency, and innovation — the four pillars behind every decision we make."
            },
          ].map((item, i) => (
            <div key={i} style={{
              background: "#ffffff", borderRadius: "20px", padding: "36px 28px",
              flex: 1, minWidth: "220px", maxWidth: "300px",
              border: "1px solid #e0f2fe", textAlign: "left",
              boxShadow: "0 4px 20px rgba(14,165,233,0.08)",
              transition: "transform 0.2s"
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-6px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{
                width: "52px", height: "52px", borderRadius: "16px",
                background: "#e0f2fe", display: "flex",
                alignItems: "center", justifyContent: "center",
                fontSize: "24px", marginBottom: "18px"
              }}>{item.icon}</div>
              <h3 style={{ color: "#0284c7", fontWeight: "700", marginBottom: "12px", fontSize: "17px" }}>
                {item.title}
              </h3>
              <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.7" }}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div style={{ padding: "70px 60px", background: "#ffffff", textAlign: "center" }}>
        <p style={{
          fontSize: "12px", fontWeight: "700", letterSpacing: "2px",
          color: "#38bdf8", marginBottom: "10px"
        }}>SIMPLE PROCESS</p>
        <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#0c4a6e", marginBottom: "40px" }}>
          How LifeKey Works
        </h2>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { step: "01", icon: "📝", title: "Register", text: "Patient or doctor signs up and creates a secure LifeKey account." },
            { step: "02", icon: "📤", title: "Upload Records", text: "Medical history, allergies, blood type, and prescriptions are added." },
            { step: "03", icon: "🔐", title: "Encrypted & Stored", text: "All data is end-to-end encrypted and securely stored in the cloud." },
            { step: "04", icon: "🚨", title: "Emergency Access", text: "Authorized doctors access the full profile instantly during emergencies." },
          ].map((item, i) => (
            <div key={i} style={{
              background: "#f0f9ff", borderRadius: "18px", padding: "28px 22px",
              flex: 1, minWidth: "180px", maxWidth: "220px",
              border: "1px solid #bae6fd", textAlign: "left"
            }}>
              <div style={{
                fontSize: "11px", fontWeight: "700", letterSpacing: "2px",
                color: "#7dd3fc", marginBottom: "10px"
              }}>STEP {item.step}</div>
              <div style={{ fontSize: "28px", marginBottom: "12px" }}>{item.icon}</div>
              <h3 style={{ color: "#0284c7", fontWeight: "700", marginBottom: "10px", fontSize: "16px" }}>
                {item.title}
              </h3>
              <p style={{ color: "#64748b", fontSize: "13px", lineHeight: "1.6" }}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHO WE SERVE ── */}
      <div style={{
        padding: "70px 60px", background: "linear-gradient(135deg, #e0f2fe, #f0f9ff)",
        textAlign: "center"
      }}>
        <p style={{
          fontSize: "12px", fontWeight: "700", letterSpacing: "2px",
          color: "#38bdf8", marginBottom: "10px"
        }}>WHO WE SERVE</p>
        <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#0c4a6e", marginBottom: "40px" }}>
          Built for Everyone in Healthcare
        </h2>
        <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            {
              icon: "🧑‍⚕️", title: "Patients",
              points: ["Store complete medical history", "Control who accesses your data", "Get faster emergency treatment", "Never repeat your history again"]
            },
            {
              icon: "👨‍⚕️", title: "Doctors",
              points: ["Instant access to patient records", "View allergies before prescribing", "Real-time critical alerts", "Reduce paperwork and delays"]
            },
            {
              icon: "🏥", title: "Hospitals",
              points: ["Integrate with existing systems", "Reduce ER processing time", "Ensure data compliance", "Better patient outcomes"]
            },
          ].map((item, i) => (
            <div key={i} style={{
              background: "#ffffff", borderRadius: "20px", padding: "36px 28px",
              flex: 1, minWidth: "220px", maxWidth: "300px",
              border: "1px solid #bae6fd",
              boxShadow: "0 4px 20px rgba(14,165,233,0.08)"
            }}>
              <div style={{ fontSize: "36px", marginBottom: "14px" }}>{item.icon}</div>
              <h3 style={{ color: "#0284c7", fontWeight: "700", marginBottom: "16px", fontSize: "18px" }}>
                {item.title}
              </h3>
              {item.points.map((pt, j) => (
                <div key={j} style={{
                  display: "flex", alignItems: "center", gap: "10px",
                  marginBottom: "10px", textAlign: "left"
                }}>
                  <div style={{
                    width: "8px", height: "8px", borderRadius: "50%",
                    background: "#0ea5e9", flexShrink: 0
                  }} />
                  <span style={{ color: "#475569", fontSize: "14px" }}>{pt}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default About;