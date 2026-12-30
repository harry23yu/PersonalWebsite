/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

// Dotted-underlined text that shows a photo or video on hover (or on tap)
const HoverPreview = ({ label, width, children }) => (
  <span tabIndex={0} className="group relative cursor-help underline decoration-dotted underline-offset-4">
    {label}
    <span className={`invisible group-hover:visible group-focus:visible absolute bottom-full left-1/2 -translate-x-1/2 mb-2 ${width} max-w-[80vw] z-10 block rounded-lg border border-gray-200 bg-white p-1 shadow-lg`}>
      {children}
    </span>
  </span>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-3xl mx-auto px-8 py-16">

        {/* Header */}
        <header className="flex justify-between items-start mb-10">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">Harry Yu</h1>
            <p className="font-mono text-sm text-gray-500 mb-1">
              Software Engineer &amp; AI Researcher | Oregon State Honors College '27
            </p>
            <p className="font-mono text-sm text-gray-400 flex items-center gap-1 mb-4">
              <MapPin className="h-3 w-3" />
              Corvallis, Oregon
            </p>
            <div className="flex gap-3">
              <a
                href="mailto:harry23yu@gmail.com"
                aria-label="Email"
                className="text-gray-400 hover:text-gray-700 transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/harry23yu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-gray-700 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/harry23yu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-400 hover:text-gray-700 transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
          <Image
            src="/LinkedIn.png"
            alt="Harry Yu"
            width={96}
            height={96}
            className="rounded-lg object-cover ml-8"
          />
        </header>

        {/* About */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-3">About</h2>
          <p className="font-mono text-sm text-gray-600 leading-relaxed">
            I am currently interning as a full-stack developer at VetsEZ and studying computer science at Oregon State University's Honors College. In the past, two of my most formative engineering experiences were at Abby Care, a healthcare startup, and the Qualcomm Institute. At Abby Care, I built full-stack features across internal tooling and user-facing products, and developed a Python system integrating Zoom and Google Drive APIs to automatically fetch, upload, and delete recordings, streamlining the company's video workflow. At the Qualcomm Institute, I served as lead programmer on a team that built Draggin' Eggs, an educational video game designed to help neurodiverse individuals develop coordination and social skills. More recently, I've been researching AI agents, including a paper in progress on why AI search agents get answers wrong. I want to combine that research with software engineering to build tools that help underrepresented communities in tech thrive.
          </p>
        </section>

        {/* Education */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-3">Education</h2>
          <div>
            <div className="flex justify-between items-baseline">
              <span className="font-bold">Oregon State University</span>
              <span className="font-mono text-sm text-gray-400">Sep 2022 - Present</span>
            </div>
            <p className="font-mono text-sm text-gray-500">
              Bachelor of Science in Computer Science (Honors College) &middot; GPA: 3.9
            </p>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-3">Work Experience</h2>
          <div className="space-y-5">

            <div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold">VetsEZ</span>
                <span className="font-mono text-sm text-gray-400">Jun 2026 - Present</span>
              </div>
              <p className="font-mono text-sm text-gray-500">Full-Stack Developer Intern</p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold">License Journey</span>
                <span className="font-mono text-sm text-gray-400">Jun 2025 - Nov 2025</span>
              </div>
              <p className="font-mono text-sm text-gray-500">Software Engineering Intern</p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold">Abby Care</span>
                <span className="font-mono text-sm text-gray-400">Nov 2024 - Mar 2025</span>
              </div>
              <p className="font-mono text-sm text-gray-500">Software Engineering Intern</p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold">Qualcomm Institute</span>
                <span className="font-mono text-sm text-gray-400">Jun 2024 - Aug 2024</span>
              </div>
              <p className="font-mono text-sm text-gray-500">Software Engineering Intern</p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold">Turmerik</span>
                <span className="font-mono text-sm text-gray-400">Mar 2024 - Jun 2024</span>
              </div>
              <p className="font-mono text-sm text-gray-500">Data Engineering Intern</p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold">URSA Engage, Oregon State University</span>
                <span className="font-mono text-sm text-gray-400">Jan 2024 - Oct 2024</span>
              </div>
              <p className="font-mono text-sm text-gray-500">Computer Science Researcher</p>
            </div>

          </div>
        </section>

        {/* Projects */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-3">Projects</h2>
          <div className="space-y-5">

            <div>
              <div className="flex justify-between items-baseline">
                <a
                  href="https://www.neurocontext.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  NeuroContext
                </a>
                <span className="font-mono text-sm text-gray-400">Aug 2026 - Oct 2026</span>
              </div>
              <p className="font-mono text-sm text-gray-400 mb-1">
                <a href="https://github.com/harry23yu/neurocontext" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
              </p>
              <p className="font-mono text-sm text-gray-600">
                Developed and built NeuroContext from scratch. NeuroContext is a freemium SaaS tool that uses the Claude API to explain implicit language like idioms, sarcasm, and social cues, as well as summarize longer text and PDFs. Built for neurodivergent people who think in literal terms, English language learners who are not familiar with implicit language, and students who want to understand texts better with instant explanations.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <a
                  href="https://github.com/harry23yu/stillgate"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  StillGate
                </a>
                <span className="font-mono text-sm text-gray-400">Oct 2026</span>
              </div>
              <p className="font-mono text-sm text-gray-400 mb-1">
                <a href="https://github.com/harry23yu/stillgate" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a> | <a href="https://devpost.com/software/still-gate" target="_blank" rel="noopener noreferrer" className="hover:underline">DevPost</a>
              </p>
              <p className="font-mono text-sm text-gray-600">
                Built StillGate with three other teammates at Cal Hacks 13.0 (UC Berkeley's flagship hackathon), a sensory-aware airport travel app for neurodivergent and sensory-sensitive travelers.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <a
                  href="https://autikit.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  AutiKit
                </a>
                <span className="font-mono text-sm text-gray-400">Feb 2026</span>
              </div>
              <p className="font-mono text-sm text-gray-400 mb-1">
                <a href="https://github.com/harry23yu/autikit" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a> | <a href="https://www.youtube.com/watch?v=lBE_njZgwpY" target="_blank" rel="noopener noreferrer" className="hover:underline">Demo</a>
              </p>
              <p className="font-mono text-sm text-gray-600">
                Placed 6th out of 125 hackers at Anthropic's Claude Code Portland hackathon by building AutiKit, an interactive coach for autistic individuals to manage sensory, communication, and task-initiation challenges.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <a
                  href="https://github.com/harry23yu/ai_trip_itinerary_generator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  AI Trip Itinerary Generator
                </a>
                <span className="font-mono text-sm text-gray-400">Jan 2026 - Feb 2026</span>
              </div>
              <p className="font-mono text-sm text-gray-400 mb-1">
                <a href="https://github.com/harry23yu/ai_trip_itinerary_generator" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
              </p>
              <p className="font-mono text-sm text-gray-600">
                Designed and built a FastAPI backend that converts user constraints into validated multi-day itineraries using LLM-generated JSON and schema enforcement. Implemented automated PDF export with timestamped filenames and a constraint-first question system to reduce hallucinations.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <a
                  href="https://www.podcasttranscriber.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  Podcast Transcriber
                </a>
                <span className="font-mono text-sm text-gray-400">Aug 2025</span>
              </div>
              <p className="font-mono text-sm text-gray-400 mb-1">
                <a href="https://github.com/harry23yu/PodcastTranscriber" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a> | <a href="https://www.youtube.com/watch?v=nFkNUwW8KEE" target="_blank" rel="noopener noreferrer" className="hover:underline">Demo</a>
              </p>
              <p className="font-mono text-sm text-gray-600">
                Built a podcast transcription tool that uses AssemblyAI and OpenAI's GPT-4o-mini model to transcribe Spotify episodes into clean text with optional ad removal. The tool also lets users download transcriptions as PDFs with speaker labels and optional timestamps.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <a
                  href="https://ndtech.itch.io/draggin-eggs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  Draggin' Eggs
                </a>
                <span className="font-mono text-sm text-gray-400">Jun 2024 - Aug 2024</span>
              </div>
              <p className="font-mono text-sm text-gray-600">
                Developed an educational video game using Unity and C# at the Qualcomm Institute designed to help neurodiverse individuals build coordination and social skills.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <a
                  href="https://play.unity.com/en/games/4f178c8d-fbdf-4b82-ab06-06455809737f/the-journey-of-the-little-brown-fox"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  The Journey of the Little Brown Fox
                </a>
                <span className="font-mono text-sm text-gray-400">Jul 2021 - Sep 2021</span>
              </div>
              <p className="font-mono text-sm text-gray-600">
                Built and published a 2D platformer browser game with Unity and C#. Game includes 10 levels, animations, music, moving platforms, enemies, collectables, and a boss battle. Received more than 3,000 players within two months.
              </p>
            </div>

          </div>
        </section>

        {/* Publications */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-3">Publications</h2>
          <div className="space-y-5">

            <div>
              <div className="flex justify-between items-baseline gap-4">
                <a
                  href="https://arxiv.org/abs/2611.04073"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  Computer-Use Agents Gain Little Benefit from a World Model When Conditioned on Tutorials
                </a>
                <span className="font-mono text-sm text-gray-400 whitespace-nowrap">Nov 2026</span>
              </div>
              <p className="font-mono text-sm text-gray-500 mt-1">
                Authors: Anh (Joe) Nguyen, Tianyi Xu*, Phat Tran*, <span className="font-bold text-gray-900">Harry Yu*</span>, Huazheng Wang, Stefan Lee (*Equal contribution)
              </p>
              <p className="font-mono text-sm text-gray-400 mb-2">
                arXiv preprint · Under review at NAACL 2027
              </p>
              <p className="font-mono text-sm text-gray-600">
                Computer-use agents are AI systems that complete tasks by operating software with clicks and keystrokes. We tested whether a world model, which predicts the outcome of an action before it is taken, still helps these agents when they already have a task tutorial. It provided little benefit, even when the agent was shown the actual next screen. This suggests that performance gains come mainly from the tutorial and from a "judge" model that selects the best proposed action.
              </p>
            </div>

          </div>
        </section>

        {/* Fun Facts */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-3">Fun Facts</h2>
          <ul className="list-disc pl-5 mt-3 space-y-1 font-mono text-sm text-gray-600 leading-relaxed">
            <li>One of my favorite computer game series is <em>The World's Hardest Game</em> — my personal bests for WHG3 and WHG4 are{" "}
            <a href="https://www.youtube.com/watch?v=xddAxg-IM00" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">332</a>{" "}
            and{" "}<a href="https://www.youtube.com/watch?v=LcKlJjXf7gE" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">78</a>{" "}
            deaths, respectively.</li>
            <li>I have watched my favorite NBA player, LeBron James, play in person twice (once in <HoverPreview label="2025" width="w-80">
              <video src="/LeBron-2025.mp4" autoPlay muted loop playsInline className="w-full rounded" />
            </HoverPreview> and once in <HoverPreview label="2026" width="w-[28rem]">
              <img src="/LeBron-2026.png" alt="LeBron James playing in 2026" className="w-full rounded" />
            </HoverPreview>).</li>
            <li>I love traveling. Geography has always fascinated me.
              <ul className="list-[circle] pl-10">
                <li>City that I most want to visit: Dubai</li>
                <li>Country that I most want to visit: Italy</li>
                <li>A niche country that I want to visit: Ethiopia (Lalibela's rock-hewn churches and the Danakil Depression)</li>
              </ul>
            </li>
          </ul>
        </section>

      </div>
    </div>
  );
};

export default Index;
