import AuthForm from './components/AuthForm';
import Image from 'next/image';
import { BsGithub, BsChatDotsFill } from 'react-icons/bs';

export default function Home() {
  return (
    <main className="flex flex-col-reverse lg:flex-row min-h-screen">
      {/* Left Column (brand) */}
      <div
        className="relative isolate overflow-hidden lg:w-1/2 p-8 sm:p-12 lg:p-16"
        style={{
          background:
            'linear-gradient(150deg, #0A4D8C 0%, #0B89C4 48%, #18C2E6 100%)',
        }}
      >
        {/* Dot-grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        {/* Soft highlight */}
        <div className="pointer-events-none absolute -top-24 -left-16 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />

        <div className="relative z-10 flex flex-col h-full max-w-xl mx-auto">
          {/* Brand mark */}
          <div className="flex items-center gap-2.5 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/25 backdrop-blur-sm">
              <BsChatDotsFill className="h-5 w-5" />
            </span>
            <span className="text-xl font-semibold tracking-tight">Nexus</span>
          </div>

          {/* Hero copy */}
          <div className="flex flex-col justify-center flex-1 py-16">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              Welcome to Nexus Chat
            </h1>
            <p className="mt-6 max-w-md text-lg text-sky-100 leading-relaxed">
              A simple, modern space to chat and connect with others.
            </p>

            <a
              href="https://github.com/yodkwtf/nexus-chat-application"
              className="mt-10 inline-flex w-fit items-center gap-2.5 rounded-full bg-white px-6 py-3 font-semibold text-slate-900 shadow-lg transition duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-900/20"
              title="GitHub Repository"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsGithub className="h-5 w-5" />
              View on GitHub
            </a>
          </div>

          {/* Footer */}
          <p className="text-sm text-sky-200">A side project, built for fun.</p>
        </div>
      </div>

      {/* Right Column (Form) */}
      <div className="relative flex items-center justify-center lg:w-1/2 bg-gradient-to-b from-white to-slate-100 p-8 sm:p-12">
        {/* Soft tinted glow to tie into the brand color */}
        <div className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-sky-200/50 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-cyan-100/50 blur-3xl" />

        <div className="relative z-10 sm:mx-auto w-full sm:max-w-md">
          <div className="flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
              <Image
                alt="logo"
                className="w-auto"
                height={40}
                width={40}
                src="/images/logo.png"
              />
            </div>

            <h2 className="mt-6 text-center text-3xl font-bold text-slate-900 tracking-tight">
              Join Nexus Chat Today!
            </h2>
            <p className="mt-2 text-center text-sm text-slate-500">
              Sign in to continue to your conversations.
            </p>
          </div>

          {/* Auth Form */}
          <AuthForm />
        </div>
      </div>
    </main>
  );
}
