import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Matheholic | Class 10 & 12 Mathematics</title>
        <meta
          name="description"
          content="Matheholic: Free math tutorials for Class 10 & 12 with formulas, concepts, and exam tips."
        />
      </Head>

      <div className="flex flex-col items-center text-center py-16">
        <h1 className="text-5xl font-extrabold text-blue-600 mb-6">
          Welcome to <span className="text-black">Matheholic</span> 📘
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mb-8">
          Unlock your potential in Class 10 & 12 Mathematics. Learn formulas,
          concepts, and exam strategies with simple step-by-step tutorials.
        </p>
        <a
          href="https://www.youtube.com/@matheholic"
          target="_blank"
          rel="noreferrer"
          className="px-8 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition"
        >
          🚀 Visit Matheholic on YouTube
        </a>
      </div>
    </>
  );
}
