import features from "../data/app";
import posts from "../data/posts";
import { FaArrowRight } from "react-icons/fa";
function Home() {
  return (
    <main>
      <section className="bg-purple-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col items-center gap-10 md:flex-row">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                Create, Read,
                <br />
                Inspire.
              </h1>

              <p className="mt-5 text-gray-600">
                Discover stories written by amazing people. Share your knowledge
                and inspire others with your unique perspective.
              </p>

              <div className="mt-6 flex gap-3">
                <a
                  href="#posts"
                  className="rounded-lg bg-purple-700 px-5 py-3 text-white"
                >
                  Explore Posts
                </a>

                <a
                  href="#get-started"
                  className="rounded-lg border bg-white px-5 py-3"
                >
                  Get Started
                </a>
              </div>
            </div>

            <div>
              <img
                src="/illustration.png"
                alt="Illustration"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="posts" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Why Choose Blogify?
            </h2>

            <p className="mt-3 text-gray-500">
              Built with modern technologies and best practices to provide the
              best blogging experience.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {features.map((item) => (
              <div key={item.id} className="w-64 rounded-lg p-5 shadow">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="mb-4 h-12 w-12"
                />

                <h3 className="mb-2 text-xl font-bold">{item.title}</h3>

                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Latest Posts</h2>
            <p className="mt-2 text-gray-500">
              Check out our most recent articles
            </p>
          </div>

          <a
            href="/posts"
            className="flex items-center gap-2 rounded-lg border px-4 py-2 hover:bg-purple-50"
          >
            View All <FaArrowRight />
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="w-80 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-56 w-full object-cover"
                />

                <span className="absolute left-3 top-3 rounded-md bg-purple-700 px-3 py-1 text-xs text-white">
                  {post.tag}
                </span>
              </div>

              <div className="p-5">
                <p className="text-sm text-gray-400">{post.date}</p>

                <h3 className="mt-2 text-xl font-bold text-gray-900">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {post.description}
                </p>

                <a
                  href={post.link}
                  className="mt-5 flex items-center gap-2 font-medium text-purple-700 hover:text-purple-900"
                >
                  Read more <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
