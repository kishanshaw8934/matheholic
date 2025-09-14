import Head from "next/head";

export default function Videos() {
  const videos = [
    { id: "VIDEO_ID_1", title: "Quadratic Equations Explained" },
    { id: "VIDEO_ID_2", title: "Trigonometry Basics" },
    { id: "VIDEO_ID_3", title: "Probability Made Easy" },
  ];

  return (
    <>
      <Head>
        <title>Matheholic Videos | Class 10 & 12 Tutorials</title>
        <meta
          name="description"
          content="Watch Matheholic's Class 10 and Class 12 math tutorials with step-by-step solutions and shortcuts."
        />
      </Head>

      <h2 className="text-4xl font-bold text-center mb-10">🎥 Matheholic Videos</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <iframe
              width="100%"
              height="200"
              src={`https://www.youtube.com/embed/${video.id}`}
              title={video.title}
              allowFullScreen
            ></iframe>
            <div className="p-4">
              <h3 className="text-lg font-semibold">{video.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
