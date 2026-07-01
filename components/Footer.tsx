export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">

        <h2 className="text-3xl font-black">
          NOVA<span className="text-cyan-400">.</span>
        </h2>

        <p className="text-gray-400">
          © 2026 Nova Aerospace. Engineering Tomorrow Beyond Earth.
        </p>

      </div>
    </footer>
  );
}