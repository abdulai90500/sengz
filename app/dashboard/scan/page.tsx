"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { ScanLine, CheckCircle, XCircle, Loader2, AlertCircle, Camera } from "lucide-react";

type ScanResult = {
  valid: boolean;
  reason?: string;
  ticket?: {
    buyerName: string;
    buyerEmail: string;
    eventTitle: string;
    scannedAt?: string | null;
  };
};

export default function ScanPage() {
  const [manualInput, setManualInput] = useState("");
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState("");
  const [cameraMode, setCameraMode] = useState(false);

  const handleScan = async (ticketNumber: string) => {
    if (!ticketNumber.trim()) return;
    setScanning(true);
    setResult(null);
    setError("");

    try {
      const res = await fetch("/api/tickets/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticketNumber: ticketNumber.trim() }),
      });
      const data = await res.json();
      if (!res.ok && res.status === 404) {
        setResult({ valid: false, reason: "Ticket not found" });
      } else if (!res.ok) {
        setError(data.error || "Scan failed");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setScanning(false);
    }
  };

  const handleCameraResult = (text: string) => {
    // Try to parse the QR JSON
    try {
      const parsed = JSON.parse(text);
      if (parsed.ticketNumber) {
        handleScan(parsed.ticketNumber);
        return;
      }
    } catch {}
    handleScan(text);
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 pt-24 pb-20">
        <div className="text-center mb-8">
          <div className="w-16 h-16 gradient-brand rounded-2xl flex items-center justify-center mx-auto mb-4 glow">
            <ScanLine className="w-8 h-8 text-amber-400" />
          </div>
          <h1 className="text-3xl font-black text-white">Ticket Scanner</h1>
          <p className="text-purple-400 text-sm mt-1">Scan or enter a ticket number to verify</p>
        </div>

        {/* Manual Input */}
        <div className="card mb-5">
          <h2 className="text-sm font-bold text-white mb-4">Manual Entry</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && handleScan(manualInput)}
              placeholder="GLOBAL-ABC123-XY12"
              className="input-field flex-1 font-mono"
            />
            <button
              onClick={() => handleScan(manualInput)}
              disabled={scanning || !manualInput}
              className="btn-primary px-5"
            >
              {scanning ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify"}
            </button>
          </div>
        </div>

        {/* Camera Scanner Placeholder */}
        <div className="card mb-5">
          <h2 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <Camera className="w-4 h-4 text-amber-400" /> Camera Scanner
          </h2>
          {!cameraMode ? (
            <button
              onClick={() => setCameraMode(true)}
              className="w-full py-8 rounded-xl border-2 border-dashed border-purple-700/40 flex flex-col items-center gap-3 hover:border-purple-500/60 transition-colors"
            >
              <Camera className="w-10 h-10 text-purple-500" />
              <span className="text-sm text-purple-400">Click to activate camera scanner</span>
            </button>
          ) : (
            <div className="text-center py-6">
              <div className="w-full h-48 rounded-xl bg-slate-900/60 border border-purple-700/40 flex items-center justify-center mb-3">
                <div className="text-center">
                  <ScanLine className="w-8 h-8 text-amber-400 mx-auto mb-2 animate-pulse" />
                  <p className="text-xs text-purple-400">Camera scanner active</p>
                  <p className="text-xs text-purple-500 mt-1">
                    Install{" "}
                    <code className="text-amber-400">html5-qrcode</code>{" "}
                    and integrate for live scanning
                  </p>
                </div>
              </div>
              <button onClick={() => setCameraMode(false)} className="btn-outline py-2 text-xs">
                Close Camera
              </button>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 p-4 rounded-xl bg-red-900/20 border border-red-700/30 text-red-400 text-sm mb-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {/* Result */}
        {result && (
          <div
            className={`rounded-2xl p-6 border ${
              result.valid
                ? "bg-emerald-900/20 border-emerald-700/40"
                : "bg-red-900/20 border-red-700/40"
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              {result.valid ? (
                <CheckCircle className="w-10 h-10 text-emerald-400" />
              ) : (
                <XCircle className="w-10 h-10 text-red-400" />
              )}
              <div>
                <p className={`text-lg font-black ${result.valid ? "text-emerald-400" : "text-red-400"}`}>
                  {result.valid ? "✓ VALID TICKET" : "✗ INVALID TICKET"}
                </p>
                {!result.valid && result.reason && (
                  <p className="text-red-300 text-sm">{result.reason}</p>
                )}
              </div>
            </div>

            {result.ticket && (
              <div className="space-y-2 border-t border-white/10 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-purple-400">Attendee</span>
                  <span className="text-white font-medium">{result.ticket.buyerName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-purple-400">Email</span>
                  <span className="text-white text-xs">{result.ticket.buyerEmail}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-purple-400">Event</span>
                  <span className="text-white font-medium">{result.ticket.eventTitle}</span>
                </div>
              </div>
            )}

            <button
              onClick={() => { setResult(null); setManualInput(""); }}
              className="mt-4 btn-outline w-full justify-center py-2 text-sm"
            >
              Scan Another
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
