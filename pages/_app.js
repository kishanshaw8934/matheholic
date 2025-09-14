import Link from "next/link";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold">📘 Matheholic</h1>
          <div className="flex gap-6 font-medium">
            <Link href="/">Home</Link>
            <Link href="/videos">Videos</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="max-w-6xl mx-auto p-6">
        <Component {...pageProps} />
      </main>
    </div>
  );
}
