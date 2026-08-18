export default function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8 text-center text-sm text-gray-500">
      <p>Muhammad Anas. Built with Next.js and FastAPI.</p>
      <div className="mt-2 flex justify-center gap-4">
        <a href="https://github.com/Muhammad-Anas804" target="_blank" rel="noopener noreferrer" className="hover:text-white">
          GitHub
        </a>
        <a href="https://linkedin.com/in/buildsaiagents" target="_blank" rel="noopener noreferrer" className="hover:text-white">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
