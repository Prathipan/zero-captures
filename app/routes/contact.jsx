import { useActionData, useSearchParams } from "@remix-run/react";
import { json, redirect } from "@remix-run/node";
import Navbar from "../components/Navbar";
import { query } from "../utils/db.server";

export const action = async ({ request }) => {
  const form = await request.formData();
  const name = form.get("name");
  const email = form.get("email");
  const message = form.get("message");

  if (!name || !email || !message) {
    return json({ error: "All fields are required." }, { status: 400 });
  }

  await query(
    "INSERT INTO contacts (name, email, message, created_at) VALUES ($1, $2, $3, NOW())",
    [name, email, message]
  );

  return redirect("/contact?success=true");
};

export default function Contact() {
  const actionData = useActionData();
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success") === "true";

  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-16 sm:px-10">
        <section className="space-y-4 pb-10">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Contact</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Let's capture your next story.</h1>
          <p className="max-w-2xl text-slate-300">
            Send a note and we&apos;ll respond with tailored photography solutions that feel elevated and effortless.
          </p>
        </section>

        <form method="post" className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/70 p-8 shadow-neon">
          {actionData?.error ? (
            <p className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-200">{actionData.error}</p>
          ) : null}
          {success ? (
            <p className="rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 animation-fade-in">
              Thank you! Your message has been sent.
            </p>
          ) : null}

          <label className="block text-sm uppercase tracking-[0.2em] text-slate-300">
            Name
            <input
              name="name"
              className="input-focus mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-5 py-4 text-white outline-none"
              placeholder="Your name"
              required
            />
          </label>

          <label className="block text-sm uppercase tracking-[0.2em] text-slate-300">
            Email
            <input
              type="email"
              name="email"
              className="input-focus mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-5 py-4 text-white outline-none"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="block text-sm uppercase tracking-[0.2em] text-slate-300">
            Message
            <textarea
              name="message"
              rows="6"
              className="input-focus mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-5 py-4 text-white outline-none"
              placeholder="Tell us about your project."
              required
            />
          </label>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-4 text-sm uppercase tracking-[0.2em] text-white transition hover:bg-accent/90"
          >
            Send Message
          </button>
        </form>
      </main>
    </div>
  );
}
