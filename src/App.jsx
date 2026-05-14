export default function MusaPortfolio() {
  const projects = [
    {
      title: 'TrustPay Fintech UX Prototype',
      category: 'UI/UX Design',
      description:
        'A trust-focused fintech interface designed to reduce transaction friction and improve user confidence during online payments.',
      skills: ['React', 'Tailwind CSS', 'UX Research', 'Accessibility'],
    },
    {
      title: 'Telemedicine Growth Strategy',
      category: 'Digital Strategy',
      description:
        'An AI-powered 30-day growth roadmap using SEO, automation, and social campaigns for healthcare engagement.',
      skills: ['SEO', 'AI Strategy', 'Email Automation', 'Meta Ads'],
    },
    {
      title: 'Mobile Banking Dashboard Redesign',
      category: 'Product Design',
      description:
        'A modern banking dashboard redesign focused on accessibility, usability, and secure navigation experiences.',
      skills: ['Figma', 'UI Design', 'Wireframing', 'User Flows'],
    },
  ];

  const workflow = [
    'User Research',
    'AI Market Research',
    'Wireframing',
    'UI Design',
    'Prototype Testing',
    'Accessibility Audit',
    'Deployment',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 text-gray-800">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-700 font-semibold uppercase tracking-widest mb-4">
              UI/UX Designer & Digital Strategist
            </p>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Musa Iliya
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              I help fintech startups and SMEs improve customer trust and digital experiences through modern UI/UX design and AI-enhanced strategy solutions.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:moseselijah821@gmail.com"
                className="bg-blue-700 hover:bg-blue-800 transition text-white px-6 py-3 rounded-2xl font-semibold shadow-lg"
              >
                Contact Me
              </a>

              <button className="border border-blue-700 text-blue-700 hover:bg-blue-50 transition px-6 py-3 rounded-2xl font-semibold">
                View Projects
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-2xl border">
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 text-white rounded-[2rem] p-8 min-h-[350px] flex flex-col justify-center">
              <p className="uppercase tracking-wider text-sm opacity-80 mb-4">
                Professional Edge
              </p>

              <h2 className="text-3xl font-bold leading-snug mb-6">
                Designing trust-focused digital experiences that improve usability, engagement, and customer confidence.
              </h2>

              <div className="space-y-3 text-blue-100">
                <div>✔ UI/UX Design</div>
                <div>✔ Digital Strategy</div>
                <div>✔ Accessibility-First Design</div>
                <div>✔ AI-Enhanced Workflows</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-white rounded-[2rem] p-10 shadow-xl border">
          <h2 className="text-4xl font-bold text-blue-800 mb-6">About Me</h2>

          <p className="text-lg leading-relaxed text-gray-600 mb-6">
            I am a UI/UX Designer and Digital Strategist passionate about creating secure, user-friendly, and accessible digital experiences. My work combines modern design principles, AI-assisted workflows, and problem-solving strategies to help businesses improve customer engagement and trust.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="bg-gray-50 p-6 rounded-2xl border hover:shadow-lg transition">
              <h3 className="font-bold text-xl mb-3 text-blue-700">UX Design</h3>
              <p className="text-gray-600">
                Designing intuitive interfaces and user flows that reduce friction and improve usability.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border hover:shadow-lg transition">
              <h3 className="font-bold text-xl mb-3 text-blue-700">Digital Strategy</h3>
              <p className="text-gray-600">
                Creating AI-powered growth strategies using SEO, automation, and audience research.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border hover:shadow-lg transition">
              <h3 className="font-bold text-xl mb-3 text-blue-700">Accessibility</h3>
              <p className="text-gray-600">
                Building inclusive digital experiences aligned with WCAG accessibility standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-bold text-blue-800 mb-3">
              Featured Projects
            </h2>
            <p className="text-gray-600 text-lg">
              Selected portfolio projects showcasing UX, fintech, and AI-enhanced strategy solutions.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-[2rem] border shadow-xl p-8 hover:-translate-y-1 transition"
            >
              <div className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full mb-5">
                {project.category}
              </div>

              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                {project.title}
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="bg-gray-100 text-gray-700 text-sm px-3 py-2 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-blue-900 text-white rounded-[2rem] p-10 shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">My Workflow</h2>

          <p className="text-blue-100 text-lg mb-10 max-w-3xl">
            I use a structured AI-enhanced workflow to research, design, test, and deploy modern digital experiences.
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {workflow.map((step, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
              >
                <div className="text-4xl font-bold text-blue-300 mb-4">
                  0{index + 1}
                </div>
                <div className="font-semibold text-lg">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACCESSIBILITY */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-[2rem] p-8 shadow-xl border">
            <h2 className="text-3xl font-bold text-blue-800 mb-5">
              Accessibility Commitment
            </h2>

            <ul className="space-y-4 text-gray-600 leading-relaxed">
              <li>✔ Alt-text descriptions for all portfolio images</li>
              <li>✔ High color contrast for readability</li>
              <li>✔ Captions for multimedia content</li>
              <li>✔ Responsive and mobile-friendly layouts</li>
              <li>✔ WCAG-inspired accessibility practices</li>
            </ul>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-xl border">
            <h2 className="text-3xl font-bold text-blue-800 mb-5">
              Data Privacy & Trust
            </h2>

            <ul className="space-y-4 text-gray-600 leading-relaxed">
              <li>✔ Secure handling of sensitive project data</li>
              <li>✔ GDPR-inspired privacy practices</li>
              <li>✔ Ethical AI and user-centered design</li>
              <li>✔ Transparent communication and workflows</li>
              <li>✔ Accessibility and privacy-first thinking</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white rounded-[2rem] p-12 text-center shadow-2xl">
          <h2 className="text-4xl font-bold mb-5">
            Let’s Build Something Meaningful
          </h2>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Interested in working together on UX design, digital strategy, or AI-enhanced product experiences? Let’s connect.
          </p>

          <a
            href="mailto:moseselijah821@gmail.com"
            className="inline-block bg-white text-blue-800 hover:bg-gray-100 transition px-8 py-4 rounded-2xl font-bold shadow-lg"
          >
            moseselijah821@gmail.com
          </a>
        </div>
      </section>
    </div>
  );
}
