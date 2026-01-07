import { useState } from "react";
import { X, CreditCard, Smartphone, Banknote } from "lucide-react";

export default function Payments() {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState("UPI");
  const [success, setSuccess] = useState(false);

  const amount = 500;

  return (
    <>
      {/* PAGE */}
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>Payments</h1>
        <p style={{ color: "#64748b", marginBottom: 24 }}>
          Complete your consultation payment
        </p>

        <div
          style={{
            background: "#ffffff",
            borderRadius: 12,
            padding: 24,
            maxWidth: 420,
          }}
        >
          <h3>Dr. Rajesh Kumar</h3>
          <p style={{ color: "#64748b" }}>Cardiologist</p>

          <h2 style={{ marginTop: 16 }}>₹{amount}</h2>

          <button
            onClick={() => setOpen(true)}
            style={{
              marginTop: 20,
              width: "100%",
              background: "#2563eb",
              color: "#fff",
              padding: "12px",
              borderRadius: 8,
              border: "none",
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Pay Now
          </button>
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div style={overlay}>
          <div style={modal}>
            {/* HEADER */}
            <div style={header}>
              <strong>MedVault Payments</strong>
              <X size={18} onClick={() => setOpen(false)} style={{ cursor: "pointer" }} />
            </div>

            {/* BODY */}
            {!success ? (
              <div style={{ display: "flex", height: 380 }}>
                {/* LEFT */}
                <div style={left}>
                  <h3>₹{amount}</h3>
                  <p style={{ fontSize: 12, color: "#64748b" }}>
                    Consultation Fee
                  </p>

                  <div style={{ marginTop: 24 }}>
                    <PayOption
                      label="UPI"
                      icon={<Smartphone size={16} />}
                      active={method === "UPI"}
                      onClick={() => setMethod("UPI")}
                    />
                    <PayOption
                      label="Card"
                      icon={<CreditCard size={16} />}
                      active={method === "CARD"}
                      onClick={() => setMethod("CARD")}
                    />
                    <PayOption
                      label="Net Banking"
                      icon={<Banknote size={16} />}
                      active={method === "NET"}
                      onClick={() => setMethod("NET")}
                    />
                  </div>
                </div>

                {/* RIGHT */}
                <div style={right}>
                  <h4>{method} Payment</h4>

                  {method === "UPI" && (
                    <input placeholder="Enter UPI ID" style={input} />
                  )}

                  {method === "CARD" && (
                    <>
                      <input placeholder="Card Number" style={input} />
                      <div style={{ display: "flex", gap: 8 }}>
                        <input placeholder="MM/YY" style={input} />
                        <input placeholder="CVV" style={input} />
                      </div>
                    </>
                  )}

                  {method === "NET" && (
                    <select style={input}>
                      <option>Select Bank</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>SBI</option>
                    </select>
                  )}

                  <button
                    onClick={() => setSuccess(true)}
                    style={payBtn}
                  >
                    Pay ₹{amount}
                  </button>
                </div>
              </div>
            ) : (
              <div style={successBox}>
                <h2>Payment Successful 🎉</h2>
                <p>Your appointment is confirmed</p>
                <button
                  onClick={() => {
                    setSuccess(false);
                    setOpen(false);
                  }}
                  style={doneBtn}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/* ===================== UI COMPONENTS ===================== */

function PayOption({ label, icon, active, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: 10,
        borderRadius: 6,
        cursor: "pointer",
        background: active ? "#e0e7ff" : "transparent",
        color: active ? "#1d4ed8" : "#334155",
        marginBottom: 6,
      }}
    >
      {icon}
      {label}
    </div>
  );
}

/* ===================== STYLES ===================== */

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modal = {
  width: 720,
  background: "#fff",
  borderRadius: 12,
  overflow: "hidden",
};

const header = {
  padding: 16,
  borderBottom: "1px solid #e5e7eb",
  display: "flex",
  justifyContent: "space-between",
};

const left = {
  width: 240,
  background: "#f8fafc",
  padding: 20,
};

const right = {
  flex: 1,
  padding: 24,
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: 12,
  borderRadius: 6,
  border: "1px solid #cbd5e1",
};

const payBtn = {
  marginTop: 20,
  width: "100%",
  background: "#2563eb",
  color: "#fff",
  padding: "12px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
};

const successBox = {
  padding: 40,
  textAlign: "center",
};

const doneBtn = {
  marginTop: 16,
  background: "#16a34a",
  color: "#fff",
  padding: "10px 20px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
};
