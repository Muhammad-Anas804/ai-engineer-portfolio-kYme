import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24 text-center">
      <p className="text-sm uppercase tracking-widest text-gray-500">
        AI Engineer - AI Agent Developer - Python Backend Developer
      </p>
      <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
        Building Intelligent AI Systems That Turn Complex Workflows Into Automated Solutions.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-gray-400">
        I design and develop AI-powered applications using Python, LLMs, RAG, LangChain, LangGraph, FastAPI, and modern backend technologies.
      </p>
      <div className="mt-10 flex justify-center gap-4">
        <Link href="/projects" className="rounded-lg bg-white px-6 py-3 font-medium text-black hover:bg-gray-200">
          Explore Projects
        </Link>
        <Link href="/contact" className="rounded-lg border border-gray-700 px-6 py-3 font-medium text-white hover:bg-gray-900">
          Contact Me
        </Link>
      </div>
    </section>
  );
}
