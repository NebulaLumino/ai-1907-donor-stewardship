"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ donorName: "", giftAmount: "", campaign: "", recognitionPreference: "", relationshipType: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.donorName || !form.giftAmount) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "donor-stewardship", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(180deg, 70%, 45%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Donor Stewardship Letter Generator</h1>
          <p className="text-gray-400 mt-1">Write heartfelt, personalized donor thank-you letters and stewardship communications</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Donor Name *</label>
              <input name="donorName" value={form.donorName} onChange={handleChange} placeholder="e.g. Margaret Chen" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Gift Amount *</label>
              <input name="giftAmount" value={form.giftAmount} onChange={handleChange} placeholder="e.g. $5,000" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition" />
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Campaign / Appeal Name</label>
            <input name="campaign" value={form.campaign} onChange={handleChange} placeholder="e.g. 2024 Annual Fund, Capital Campaign" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Recognition Preference</label>
              <select name="recognitionPreference" value={form.recognitionPreference} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition">
                <option value="">Select preference...</option>
                <option>Named Gift / Plaque</option>
                <option>Newsletter Mention</option>
                <option>Website Recognition</option>
                <option>Event Invitation</option>
                <option>Anonymous</option>
                <option>No Recognition</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Relationship Type</label>
              <select name="relationshipType" value={form.relationshipType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition">
                <option value="">Select type...</option>
                <option>First-Time Donor</option>
                <option>Returning Donor</option>
                <option>Monthly Giver</option>
                <option>Major Gift Donor ($1,000+)</option>
                <option>Board Member Donor</option>
                <option>Corporate Donor</option>
                <option>Legacy / Planned Gift Donor</option>
              </select>
            </div>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(180deg, 70%, 45%)" }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Generating Letter..." : "Generate Donor Stewardship Letter"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(180deg, 70%, 45%)" }}>Generated Letter</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
