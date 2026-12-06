
import Link from "next/link";
import {ArrowRight, Recycle, Leaf, ScanLine, ShieldCheck, Zap,} from "lucide-react";
import WasteClassifier from "@/components/waste/WasteClassifier";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Recycle size={23} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            WASTAL<span className="text-blue-600">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm font-medium text-slate-600 md:flex">
          <Link href="#home" className="transition hover:text-blue-600">
            Home
          </Link>
          <Link href="#features" className="transition hover:text-blue-600">
            Features
          </Link>
          <Link href="#about" className="transition hover:text-blue-600">
            About
          </Link>
        </div>

        <Link
          href="#classifier"
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Get Started
          <ArrowRight size={16} />
        </Link>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-16 px-8 py-24 md:grid-cols-2"
      >
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            <Zap size={15} />
            AI-Powered Waste Classification
          </div>

          <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">
            Smarter Waste
            <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Classification.
            </span>
            Cleaner Future.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-500">
            Identify and classify waste using artificial intelligence.
            WASTAL helps distinguish organic and recyclable waste through
            deep learning technology.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#classifier"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Start Classification
              <ArrowRight size={18} />
            </Link>

            <Link
              href="#features"
              className="rounded-xl border border-slate-200 px-6 py-4 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Explore Features
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="text-2xl font-bold text-slate-900">02</p>
              <p className="mt-1 text-sm text-slate-500">Waste Categories</p>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <p className="text-2xl font-bold text-slate-900">AI</p>
              <p className="mt-1 text-sm text-slate-500">Deep Learning</p>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <p className="text-2xl font-bold text-slate-900">CNN</p>
              <p className="mt-1 text-sm text-slate-500">Model Architecture</p>
            </div>
          </div>
        </div>

        {/* Classification Preview */}
        <div
          id="classifier"
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
          <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-cyan-100 blur-3xl" />

          <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-200/70">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold text-slate-900">
                  Waste Recognition
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  AI classification preview
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <ScanLine size={24} />
              </div>
            </div>

            <div className="mt-7 flex h-56 items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50">
              <div className="text-center">
                <ScanLine className="mx-auto text-blue-400" size={48} />
                <p className="mt-4 font-semibold text-slate-700">
                  AI Image Recognition
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Upload an image to get started
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-green-50 p-4">
                <div className="flex items-center gap-3">
                  <Leaf className="text-green-600" size={21} />
                  <span className="font-semibold text-slate-700">
                    Organic
                  </span>
                </div>
                <span className="text-sm font-semibold text-green-600">
                  Class 0
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-blue-50 p-4">
                <div className="flex items-center gap-3">
                  <Recycle className="text-blue-600" size={21} />
                  <span className="font-semibold text-slate-700">
                    Recyclable
                  </span>
                </div>
                <span className="text-sm font-semibold text-blue-600">
                  Class 1
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={15} />
              Powered by WASTAL Deep Learning Model
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-50 px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Core Features
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Intelligent Waste Management
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Simplifying waste identification through computer vision
              and deep learning technology.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ScanLine,
                title: "AI Recognition",
                description:
                  "Automatically identify waste categories from uploaded images.",
              },
              {
                icon: Recycle,
                title: "Two-Class Classification",
                description:
                  "Distinguish between organic and recyclable waste.",
              },
              {
                icon: Zap,
                title: "Fast Prediction",
                description:
                  "Get classification results through a deep learning model.",
              },
            ].map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Waste Classifier */}
      <section id="classifier" className="bg-white px-8 py-24">
        <WasteClassifier />
      </section>
      
      {/* Footer */}
      <footer
        id="about"
        className="border-t border-slate-200 bg-white px-8 py-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-bold text-slate-900">
            WASTAL<span className="text-blue-600">.</span>
          </p>
          <p className="text-sm text-slate-500">
            AI Powered Waste Classification © 2026
          </p>
        </div>
      </footer>
    </main>
  );
}
