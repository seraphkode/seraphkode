import { useState } from "react";

const CONTACT_EMAIL = "seraphkode@gmail.com";
const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID || "service_sbzaute";
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { id, value } = event.target;
    setForm((current) => ({
      ...current,
      [id]: value
    }));
  }

  function showAlert(options) {
    if (window.Swal?.fire) {
      window.Swal.fire(options);
      return;
    }

    const message = options.text || options.title || "Something happened.";
    window.alert(message);
  }

  function openMailClient() {
    const subject = encodeURIComponent(`New project inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name.trim()}`,
        `Email: ${form.email.trim()}`,
        "",
        "Project details:",
        form.message.trim()
      ].join("\n")
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showAlert({
        icon: "warning",
        title: "Missing details",
        text: "Please fill in your name, email, and project details."
      });
      return;
    }

    if (!EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      openMailClient();
      showAlert({
        icon: "info",
        title: "Opening your mail app",
        text: `Your mail app will open with the message addressed to ${CONTACT_EMAIL}.`
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            name: form.name.trim(),
            email: form.email.trim(),
            from_name: form.name.trim(),
            from_email: form.email.trim(),
            message: form.message.trim(),
            reply_to: form.email.trim(),
            to_email: CONTACT_EMAIL
          }
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Email request failed with status ${response.status}`);
      }

      setForm({
        name: "",
        email: "",
        message: ""
      });

      showAlert({
        icon: "success",
        title: "Message sent",
        text: `Your message has been sent to ${CONTACT_EMAIL}.`,
        confirmButtonColor: "#0f172a"
      });
    } catch (error) {
      showAlert({
        icon: "error",
        title: "Email send failed",
        text: error.message || "The website could not send the message."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-coral">Contact</p>
          <h1 className="mt-4 text-5xl font-bold">Let’s build your next website or business app</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            If you want a responsive website, startup landing page, business dashboard, or UI redesign, this is the place to start.
          </p>
          <p className="mt-4 text-base leading-7 text-slate-500">
            Form submissions are sent to {CONTACT_EMAIL}. If direct sending is unavailable, your mail app will open with the details filled in.
          </p>
          <div className="mt-8 space-y-4 text-lg">
            <p><span className="font-semibold">Email:</span> {CONTACT_EMAIL}</p>
            <p><span className="font-semibold">Focus:</span> Businesses, freelancers, companies, startups</p>
            <p><span className="font-semibold">Services:</span> Web design, web apps, UI design, responsive front-end</p>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
          <h2 className="text-2xl font-bold">Project inquiry</h2>
          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold">Name</label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-coral"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold">Email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-coral"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-semibold">Project details</label>
              <textarea
                id="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-coral"
                placeholder="Tell me about your website or app"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-coral disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
