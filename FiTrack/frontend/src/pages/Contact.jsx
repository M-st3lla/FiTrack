import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { apiRequest } from "../api/client";
import socialLinks from "../data/socialLinks";
import SocialIcon from "../components/SocialIcon";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);
    const [apiError, setApiError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const onChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setSent(false);
        setApiError("");
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        const errs = {};
        if (form.name.trim().length < 2) errs.name = "Enter your name (at least 2 characters)";
        if (!emailRe.test(form.email)) errs.email = "Enter a valid email address";
        if (form.message.trim().length < 10 || form.message.trim().length > 2000) {
            errs.message = "Message must be between 10 and 2000 characters";
        }
        setErrors(errs);
        if (Object.keys(errs).length) return;

        setSubmitting(true);
        setApiError("");
        try {
            const result = await apiRequest("/contact", {
                method: "POST",
                auth: false,
                body: {
                    name: form.name.trim(),
                    email: form.email.trim(),
                    message: form.message.trim(),
                },
            });
            setSent(true);
            setForm({ name: "", email: "", message: "" });
            return result;
        } catch (error) {
            setApiError(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const cls = (k) =>
        `fitness-field ${errors[k] ? "border-red-400" : ""
        }`;

    return (
        <div>
            <PageHeader title="Let's talk" subtitle="Questions, feedback or an idea for FiTrack? We’re listening." />

            <div className="contact-layout">
                <aside className="contact-callout">
                    <span className="eyebrow">We’re here</span>
                    <strong>GOOD<br />ENERGY<br />ONLY.</strong>
                    <p>Send a note and help us make FiTrack better for your training routine.</p>
                    <nav aria-label="Social media" className="relative z-10 mt-6 flex flex-wrap gap-3 text-[#f1e9dc]">
                        {socialLinks.map(({ label, icon, href }) => (
                            <a
                                key={label}
                                href={href}
                                title={href}
                                aria-label={`${label} FiTrack profile`}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-full p-1 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                <SocialIcon platform={icon} />
                            </a>
                        ))}
                    </nav>
                    <span className="contact-star" aria-hidden="true" />
                </aside>
                <form onSubmit={onSubmit} noValidate className="contact-form space-y-5">
                <label className="block">
                    <span className="text-sm font-medium">Name</span>
                    <input name="name" value={form.name} onChange={onChange} className={cls("name")} />
                    {errors.name && <span className="text-xs text-red-600">{errors.name}</span>}
                </label>
                <label className="block">
                    <span className="text-sm font-medium">Email</span>
                    <input type="email" name="email" value={form.email} onChange={onChange} className={cls("email")} />
                    {errors.email && <span className="text-xs text-red-600">{errors.email}</span>}
                </label>
                <label className="block">
                    <span className="text-sm font-medium">Message</span>
                    <textarea name="message" rows={5} value={form.message} onChange={onChange} className={cls("message")} />
                    {errors.message && <span className="text-xs text-red-600">{errors.message}</span>}
                </label>

                {sent && <p className="text-sm font-bold text-[#4023CE]">Thanks! Your message has been sent ✓</p>}
                {apiError && <p role="alert" className="text-sm text-red-600">{apiError}</p>}

                <button disabled={submitting} className="rounded-full bg-[#f86d29] px-7 py-3.5 text-sm font-black text-[#271C5E] hover:bg-[#ff8c53] disabled:cursor-not-allowed disabled:opacity-60">
                    {submitting ? "Sending…" : "Send message"}
                </button>
                </form>
            </div>
        </div>
    );
}