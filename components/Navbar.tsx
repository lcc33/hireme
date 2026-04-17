
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
        <h1 className="text-2xl font-bold tracking-tighter">MUHAMMAD</h1>
        <a href="#reasons" className="text-lg hover:text-yellow-400 transition-colors">
          Why Hire Me →
        </a>
      </div>
    </nav>
  );
}
