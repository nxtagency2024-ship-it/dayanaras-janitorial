import { useEffect, useRef, useState } from "react";
import { FORM_ENDPOINT } from "../config.js";

const EMPTY = { name: "", phone: "", type: "", service: "", city: "", urgency: "", preferred_date: "" };
const today = () => new Date().toISOString().slice(0, 10);

const RULES = {
  name: (v) => v.trim().length >= 2 || "Please enter your full name.",
  phone: (v) => /^\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(v.trim()) || "Enter a valid 10-digit US phone number.",
  type: (v) => !!v || "Select residential or commercial.",
  service: (v) => !!v || "Select the service you need.",
  city: (v) => v.trim().length >= 2 || "Enter the city where cleaning is needed.",
  urgency: (v) => !!v || "Select how soon you need service.",
  preferred_date: (v) => !v || v >= today() || "Choose today or a later date.",
};

const SERVICE_OPTIONS = [
  ["Residential", ["Residential Cleaning"]],
  ["Commercial", ["Office Cleaning", "Floor Maintenance", "Common Area Cleaning", "Building Cleaning", "Commercial Bathroom Cleaning"]],
];
const URGENCY = ["Emergency / As soon as possible", "Within 24–48 hours", "This week", "Flexible"];

export default function QuoteModal({ open, onClose }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: "", text: "" });
  const [sending, setSending] = useState(false);
  const firstField = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => firstField.current?.focus(), 60);
    return () => { window.removeEventListener("keydown", onKey); clearTimeout(t); };
  }, [open, onClose]);

  if (!open) return null;

  const set = (name) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name] && RULES[name] && RULES[name](value) === true) {
      setErrors((er) => ({ ...er, [name]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    for (const key of Object.keys(RULES)) {
      const res = RULES[key](values[key]);
      if (res !== true) next[key] = res;
    }
    setErrors(next);
    return next;
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ kind: "", text: "" });
    const errs = validate();
    if (Object.keys(errs).length) {
      const firstKey = Object.keys(errs)[0];
      document.getElementById(`q-${firstKey}`)?.focus();
      return;
    }
    setSending(true);
    try {
      const r = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          _subject: "New free quote request - Dayanara's Janitorial",
          _captcha: "false",
          _template: "table",
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || (j.success !== undefined && String(j.success) !== "true")) throw new Error("send failed");
      setStatus({ kind: "ok", text: "Thank you! Your quote request was sent. We will contact you soon." });
      setValues(EMPTY);
    } catch {
      setStatus({ kind: "bad", text: "We couldn't send your request. Please try again, or email dayanarasjan891@gmail.com directly." });
    } finally {
      setSending(false);
    }
  };

  const field = (id, label, input, full = false) => (
    <div className={`field ${errors[id] ? "invalid" : ""} ${full ? "full" : ""}`} key={id}>
      <label htmlFor={`q-${id}`}>{label}</label>
      {input}
      <span className="err" role="alert">{errors[id] || ""}</span>
    </div>
  );

  return (
    <div className="modal open" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="quote-title">
        <button className="x" onClick={onClose} aria-label="Close quote form">×</button>
        <h2 id="quote-title">Request a Free Quote</h2>
        <p className="muted">Tell us about your property and we will get back to you.</p>
        <form onSubmit={submit} noValidate>
          <div className="fgrid">
            {field("name", "Full name *", <input id="q-name" ref={firstField} value={values.name} onChange={set("name")} autoComplete="name" />)}
            {field("phone", "Phone number *", <input id="q-phone" type="tel" value={values.phone} onChange={set("phone")} autoComplete="tel" placeholder="(555) 555-5555" />)}
            {field("type", "Type of cleaning *",
              <select id="q-type" value={values.type} onChange={set("type")}>
                <option value="">Select…</option><option>Residential</option><option>Commercial</option>
              </select>)}
            {field("service", "Service requested *",
              <select id="q-service" value={values.service} onChange={set("service")}>
                <option value="">Select…</option>
                {SERVICE_OPTIONS.map(([group, items]) => (
                  <optgroup key={group} label={group}>{items.map((s) => <option key={s}>{s}</option>)}</optgroup>
                ))}
              </select>)}
            {field("city", "City *", <input id="q-city" value={values.city} onChange={set("city")} autoComplete="address-level2" />)}
            {field("urgency", "Urgency *",
              <select id="q-urgency" value={values.urgency} onChange={set("urgency")}>
                <option value="">Select…</option>{URGENCY.map((u) => <option key={u}>{u}</option>)}
              </select>)}
            {field("preferred_date", "Preferred date",
              <input id="q-preferred_date" type="date" min={today()} value={values.preferred_date} onChange={set("preferred_date")} />, true)}
          </div>
          <button className="btn block" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send Free Quote Request"}
          </button>
          {status.text && <div className={`status ${status.kind}`} role="status">{status.text}</div>}
          <p className="fine">We use your information only to respond to your quote request.</p>
        </form>
      </div>
    </div>
  );
}
