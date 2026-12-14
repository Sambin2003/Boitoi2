"use client";
import { useEffect, useState } from "react";

const DEFAULT = {
  title: "কথা বলার সাহস",
  subtitle: "ভয়কে জয় করার ১০টি কৌশল",
  price: "99",
  oldPrice: "199",
  desc: "ক্লাসে, ভাইভায়, মিটিংয়ে - সবার সামনে কথা বলতে ভয় লাগে? এই বইটা আপনার ভয়কে সাহসে বদলে দিবে।",
  cover: "/cover.jpg",
  paymentLink: "",
  whatsapp: "8801700000000",
  points: ["ক্লাসে কথা বলার ভয় দূর করার উপায়", "ভাইভা বোর্ডে আত্মবিশ্বাসী থাকার কৌশল", "সবার সামনে কথা বলার ১০টি সিক্রেট", "নার্ভাসনেস কন্ট্রোল করার ৫ মিনিটের টেকনিক"]
};

export default function Admin() {
  const [s, setS] = useState(DEFAULT);
  const [pass, setPass] = useState("");
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("boitoi-settings");
    if (saved) setS(JSON.parse(saved));
  }, []);
  const save = () => {
    localStorage.setItem("boitoi-settings", JSON.stringify(s));
    alert("সেভ হইছে! এখন হোম পেজে দেখো।");
  };
  if (!ok) return (
    <div style={{ maxWidth: 400, margin: "100px auto", padding: 20, fontFamily: "sans-serif", textAlign: "center" }}>
      <h2>🔐 Admin Login</h2>
      <input type="password" placeholder="Password দাও" value={pass} onChange={e => setPass(e.target.value)} style={{ width: "100%", padding: 12, marginBottom: 10, borderRadius: 8, border: "1px solid #ccc" }} />
      <button onClick={() => pass === "admin123" ? setOk(true) : alert("ভুল পাসওয়ার্ড!")} style={{ width: "100%", padding: 12, background: "#111", color: "#fff", border: 0, borderRadius: 8 }}>Login</button>
      <p style={{ fontSize: 12, color: "#999" }}>Password: admin123</p>
    </div>
  );
  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20, fontFamily: "sans-serif" }}>
      <h2>📝 বইয়ের তথ্য বদলাও</h2>
      <label>বইয়ের নাম</label><input value={s.title} onChange={e => setS({ ...s, title: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0 12px", borderRadius: 8, border: "1px solid #ccc" }} />
      <label>সাব-টাইটেল</label><input value={s.subtitle} onChange={e => setS({ ...s, subtitle: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0 12px", borderRadius: 8, border: "1px solid #ccc" }} />
      <label>দাম</label><input value={s.price} onChange={e => setS({ ...s, price: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0 12px", borderRadius: 8, border: "1px solid #ccc" }} />
      <label>আগের দাম</label><input value={s.oldPrice} onChange={e => setS({ ...s, oldPrice: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0 12px", borderRadius: 8, border: "1px solid #ccc" }} />
      <label>বর্ণনা</label><textarea value={s.desc} onChange={e => setS({ ...s, desc: e.target.value })} rows={3} style={{ width: "100%", padding: 10, margin: "5px 0 12px", borderRadius: 8, border: "1px solid #ccc" }} />
      <label>কভার ছবির লিংক</label><input value={s.cover} onChange={e => setS({ ...s, cover: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0 12px", borderRadius: 8, border: "1px solid #ccc" }} />
      <label>পেমেন্ট লিংক (bKash / SSLCOMMERZ)</label><input value={s.paymentLink} onChange={e => setS({ ...s, paymentLink: e.target.value })} placeholder="খালি থাকলে WhatsApp এ যাবে" style={{ width: "100%", padding: 10, margin: "5px 0 12px", borderRadius: 8, border: "1px solid #ccc" }} />
      <label>WhatsApp নাম্বার</label><input value={s.whatsapp} onChange={e => setS({ ...s, whatsapp: e.target.value })} style={{ width: "100%", padding: 10, margin: "5px 0 12px", borderRadius: 8, border: "1px solid #ccc" }} />
      <button onClick={save} style={{ width: "100%", padding: 14, background: "#00a854", color: "#fff", border: 0, borderRadius: 10, fontWeight: "bold", fontSize: 16 }}>✅ সেভ করো</button>
      <a href="/" style={{ display: "block", textAlign: "center", marginTop: 12 }}>← হোম পেজে যাও</a>
    </div>
  );
}
