"use client";

import { useState, useEffect } from "react";
import { submitReport, isFirebaseConfigured } from "@/lib/firebase";

export function IntakeForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [docId, setDocId] = useState("");
  const [error, setError] = useState("");

  const [firebaseReady, setFirebaseReady] = useState(false);

  useEffect(() => {
    setFirebaseReady(isFirebaseConfigured());
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const report = {
      facility: formData.get("facility") as string,
      incidentDate: formData.get("incidentDate") as string,
      category: formData.get("category") as string,
      description: formData.get("description") as string,
      contact: (formData.get("contact") as string) || "Anonymous",
      userAgent: navigator.userAgent,
      submittedAt: new Date().toISOString(),
    };

    try {
      if (firebaseReady) {
        const id = await submitReport(report);
        setDocId(id);
      } else {
        console.warn("[LIHI] Firebase not configured — report logged to console only:", report);
        setDocId("local-test-" + Math.floor(Math.random() * 10000));
      }
      setIsSuccess(true);
    } catch (err: any) {
      console.error("[LIHI] Firestore write failed:", err);
      setError(err.message || "Failed to submit report. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-brand-500/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-brand-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Report Received</h3>
        <p className="text-gray-400 mb-6">Your confidential intake record has been logged. Thank you for helping document the truth.</p>
        {firebaseReady && <p className="text-xs text-gray-500 font-mono mb-6">Record ID: {docId}</p>}
        <button onClick={() => setIsSuccess(false)} className="secondary-btn px-6 py-3 text-sm font-semibold text-brand-300 rounded-xl">
          Submit Another Report
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in">
        {error && (
          <div className="p-4 bg-danger-500/10 border border-danger-500/20 rounded-xl text-danger-400 text-sm">
            {error}
          </div>
        )}
        
        {/* Facility */}
        <div>
          <label htmlFor="facility" className="block text-sm font-semibold text-gray-300 mb-2">Facility / Property Name</label>
          <select id="facility" name="facility" required className="form-input w-full px-4 py-3 rounded-xl text-white text-sm" defaultValue="">
            <option value="" disabled>Select a facility...</option>
            <option value="Clay Apartments">Clay Apartments (Seattle, WA)</option>
            <option value="Other LIHI Facility">Other LIHI Property</option>
          </select>
        </div>

        {/* Date & Category Row */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="incidentDate" className="block text-sm font-semibold text-gray-300 mb-2">Date of Incident</label>
            <input type="date" id="incidentDate" name="incidentDate" required className="form-input w-full px-4 py-3 rounded-xl text-white text-sm" />
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-semibold text-gray-300 mb-2">Category of Violation</label>
            <select id="category" name="category" required className="form-input w-full px-4 py-3 rounded-xl text-white text-sm" defaultValue="">
              <option value="" disabled>Select category...</option>
              <option value="Safety & Security">Safety & Security Neglect</option>
              <option value="Medical / Overdose Emergency">Emergency Response Failure</option>
              <option value="Maintenance / Habitability">Habitability / Maintenance</option>
              <option value="Staff Retaliation / Conduct">Staff Misconduct / Retaliation</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-300 mb-2">Detailed Description</label>
          <textarea id="description" name="description" rows={5} required className="form-input w-full px-4 py-3 rounded-xl text-white text-sm resize-y" placeholder="Describe what you witnessed. Include unit numbers, staff involved, dates, dispatch or responder info…"></textarea>
        </div>

        {/* Contact */}
        <div>
          <label htmlFor="contact" className="block text-sm font-semibold text-gray-300 mb-2">Contact Info <span className="text-gray-600 font-normal">(Optional — anonymous is fine)</span></label>
          <input type="text" id="contact" name="contact" className="form-input w-full px-4 py-3 rounded-xl text-white text-sm" placeholder="Email or phone (leave blank for anonymous)" />
        </div>

        {/* Submit */}
        <button type="submit" disabled={isSubmitting} className="w-full cta-btn py-4 px-6 rounded-xl text-base font-bold text-white flex items-center justify-center gap-2 mt-2 disabled:opacity-70">
          {isSubmitting ? (
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25"></circle><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" className="opacity-75"></path></svg>
              Submitting to Firestore...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Submit Confidential Intake Record
            </>
          )}
        </button>

        {/* Legal Notice */}
        <p className="text-center text-xs text-gray-600 mt-3">
          Legal Action Reference: COMPLAINT FILED NOV 25, 2026.<br />
          All communications handled under litigation work-product protections.
        </p>
      </form>
      
      {/* Firebase Status Badge */}
      {!firebaseReady && (
        <div className="absolute -bottom-10 right-0 flex items-center gap-2 text-xs font-mono text-amber-500">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          Firestore: Config Needed
        </div>
      )}
    </div>
  );
}
