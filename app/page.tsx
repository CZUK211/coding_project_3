export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">
        <header className="bg-gray-900 text-white px-8 py-8">
          <h1 className="text-4xl font-bold">Christopher Zuk</h1>
          <p className="mt-2 text-sm text-gray-300">
            Tampa, FL | Business Analytics & Information Systems Student
          </p>

          <div className="mt-3 text-sm text-gray-300 flex flex-col gap-1 sm:flex-row sm:gap-4">
            <a
              href="mailto:christopherzuk@gmail.com"
              className="hover:text-white"
            >
              christopherzuk@gmail.com
            </a>
            <span>•</span>
            <a
              href="https://www.linkedin.com/in/chris-zuk-a22a3427b"
              className="hover:text-white"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href="https://github.com/CZUK211"
              className="hover:text-white"
            >
              GitHub
            </a>
          </div>
        </header>

        <div className="px-8 py-8">
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-300 pb-2 mb-3">
              Summary
            </h2>
            <p className="text-gray-700 leading-7">
              I am a Business Analytics and Information Systems student at USF
              with an interest in coding, business technology, and data. I am
              currently learning JavaScript, React, and working with tools like
              Excel and APIs. I am trying to improve my coding skills and gain
              real experience through projects and internships.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-300 pb-2 mb-3">
              Education
            </h2>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                University of South Florida
              </h3>
              <p className="text-gray-700">
                B.S. in Business Analytics &amp; Information Systems
              </p>
              <p className="text-sm text-gray-500">
                Expected Graduation: Fall 2026 | GPA: 3.05
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-300 pb-2 mb-3">
              Work Experience
            </h2>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800">
                Content Intern — Juneco, Inc.
              </h3>
              <p className="text-sm text-gray-500">2025 – Present</p>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>
                  Write blogs, website content, and social media posts for
                  clients.
                </li>
                <li>
                  Work with a team to create content for different industries.
                </li>
                <li>Learn how agencies manage branding and digital content.</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800">
                Tennis Professional — Life Time Fitness
              </h3>
              <p className="text-sm text-gray-500">2025 – Present</p>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>
                  Coach players of different skill levels in private lessons and
                  clinics.
                </li>
                <li>Help organize scheduling and daily tennis operations.</li>
                <li>Build communication skills working with members.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                Tennis Professional — Hunters Green Country Club
              </h3>
              <p className="text-sm text-gray-500">2024 – 2025</p>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>
                  Helped run junior clinics, private lessons, and tournaments.
                </li>
                <li>Worked with members and staff in daily club operations.</li>
                <li>Improved leadership and customer service skills.</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-300 pb-2 mb-3">
              Skills
            </h2>
            <div className="grid grid-cols-2 gap-2 text-gray-700">
              <p>JavaScript</p>
              <p>React</p>
              <p>Next.js</p>
              <p>HTML</p>
              <p>CSS</p>
              <p>Tailwind CSS</p>
              <p>Microsoft Excel</p>
              <p>Data Analysis</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-300 pb-2 mb-3">
              Projects
            </h2>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Built beginner web apps using JavaScript and APIs in class.</li>
              <li>Created interactive forms and dashboards for assignments.</li>
              <li>Practicing React and Next.js for front-end development.</li>
            </ul>
          </section>
        </div>

        <footer className="bg-gray-50 px-8 py-4 text-sm text-gray-500 text-center">
          Built using Next.js and Tailwind CSS
        </footer>
      </div>
    </main>
  );
}