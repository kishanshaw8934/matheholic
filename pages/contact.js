import Head from "next/head";

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact | Matheholic</title>
        <meta
          name="description"
          content="Get in touch with Matheholic for math doubts, collaborations, or tutoring."
        />
      </Head>

      <div className="flex justify-center">
        <div className="bg-white rounded-xl shadow-md p-8 max-w-md text-center">
          <h2 className="text-3xl font-bold mb-4">📩 Contact Matheholic</h2>
          <p className="mb-4 text-gray-700">
            Have questions or want to collaborate? Reach out anytime!
          </p>
          <p className="text-lg mb-2">
            📧 Email:{" "}
            <a
              href="mailto:matheholic@gmail.com"
              className="text-blue-600 font-medium"
            >
              matheholic@gmail.com
            </a>
          </p>
          <p className="text-lg">
            📺 YouTube:{" "}
            <a
              href="https://www.youtube.com/@matheholic"
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 font-medium"
            >
              Visit Matheholic Channel
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
