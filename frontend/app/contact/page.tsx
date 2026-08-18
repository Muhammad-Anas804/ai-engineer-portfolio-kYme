"use client";

import { useState } from "react";
import { submitContact } from "@/lib/api";

export default function ContactPage() {
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      project_type: (form.elements.namedItem("project_type") as HTMLInputElement).value,
      budget: (form.elements.namedItem("budget") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      await submitContact(data);
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold text-white">Let us build something together</h1>
      <p className="mt-2 text-gray-400">Have an AI project, agent, or backend system in mind? Tell me about it.</p>

      <form onSubmit={handleSubmit} className="mt-10 space-y-4">
        <input name="name" required minLength={2} placeholder="Your name" className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500" />
        <input name="email" type="email" required placeholder="Your email" className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500" />
        <input name="company" placeholder="Company (optional)" className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500" />
        <input name="project_type" placeholder="Project type (optional)" className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500" />
        <input name="budget" placeholder="Budget (optional)" className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500" />
        <textarea name="message" required minLength={10} rows={5} placeholder="Tell me about your project" className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder-gray-500" />

        <button type="submit" disabled={status === "sending"} className="w-full rounded-lg bg-white px-6 py-3 font-medium text-black hover:bg-gray-200 disabled:opacity-50">
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "sent" ? <p className="text-center text-green-400">Message sent. I will get back to you soon.</p> : null}
        {status === "error" ? <p className="text-center text-red-400">{errorMsg}</p> : null}
      </form>
    </section>
  );
}
