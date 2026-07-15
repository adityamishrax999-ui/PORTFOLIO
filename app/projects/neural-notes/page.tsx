import Link from "next/link";
import {
  ArrowLeft,
  BrainCircuit,
  CalendarCheck,
  CheckCircle2,
  FileText,
  GraduationCap,
  Layers3,
  Mic,
  Search,
  Sparkles,
  Zap
} from "lucide-react";

const flashcards = [
  { term: "Neural Network", detail: "Learns patterns through weighted layers and activation functions." },
  { term: "Gradient Descent", detail: "Optimizes model weights by reducing prediction error step by step." },
  { term: "Overfitting", detail: "When a model memorizes training data instead of generalizing well." }
];

const weakTopics = [
  { label: "Backpropagation", value: "72%" },
  { label: "Model Evaluation", value: "64%" },
  { label: "Feature Scaling", value: "58%" }
];

export default function NeuralNotesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#060813] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -left-28 top-0 h-96 w-96 rounded-full bg-cyan/25 blur-3xl" />
        <div className="absolute right-[-10rem] top-32 h-[34rem] w-[34rem] rounded-full bg-violet/25 blur-3xl" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-plasma/20 blur-3xl" />
        <div className="hero-grid absolute inset-0 opacity-30" />
      </div>

      <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/#projects" className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-white/78 backdrop-blur-xl transition hover:border-cyan/50 hover:text-cyan">
          <ArrowLeft className="h-4 w-4" />
          Portfolio
        </Link>
        <div className="flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/10 px-4 py-2 text-sm text-cyan">
          <BrainCircuit className="h-4 w-4" />
          Neural Notes
        </div>
      </nav>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-7xl items-center gap-10 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[.95fr_1.05fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-cyan backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            AI-powered study assistant
          </p>
          <h1 className="font-display text-[clamp(3rem,8vw,7.6rem)] font-semibold leading-[0.92] tracking-normal">
            Learn faster with notes that think.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/68">
            Neural Notes turns lectures, PDFs, and rough class notes into clean summaries, smart flashcards, revision plans, and weak-topic insights for students.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#workspace" className="magnetic inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3 font-semibold text-void shadow-neon">
              <Zap className="h-5 w-5" />
              Try Demo
            </a>
            <a href="#features" className="magnetic inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white/82">
              <Layers3 className="h-5 w-5" />
              Features
            </a>
          </div>
        </div>

        <div id="workspace" className="relative">
          <div className="absolute inset-8 rounded-full bg-cyan/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[8px] border border-white/12 bg-white/[0.07] p-4 shadow-2xl backdrop-blur-2xl">
            <div className="mb-4 flex items-center justify-between rounded-[8px] border border-white/10 bg-black/28 px-4 py-3">
              <div>
                <p className="font-display text-lg">Machine Learning Lecture</p>
                <p className="text-xs text-white/48">Auto-summarized 2 minutes ago</p>
              </div>
              <Mic className="h-5 w-5 text-cyan" />
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
              <article className="rounded-[8px] border border-white/10 bg-black/28 p-5">
                <div className="mb-4 flex items-center gap-2 text-cyan">
                  <FileText className="h-5 w-5" />
                  <span className="text-sm uppercase tracking-[0.22em]">Smart Summary</span>
                </div>
                <h2 className="font-display text-3xl font-semibold">Core concepts extracted</h2>
                <ul className="mt-5 space-y-4 text-sm leading-6 text-white/68">
                  <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan" /> Supervised learning maps inputs to known labels using training examples.</li>
                  <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan" /> Loss functions measure error, while optimizers improve model weights.</li>
                  <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan" /> Evaluation metrics reveal whether a model performs well on unseen data.</li>
                </ul>
              </article>

              <aside className="space-y-4">
                <div className="rounded-[8px] border border-white/10 bg-black/28 p-5">
                  <div className="mb-4 flex items-center gap-2 text-cyan">
                    <Search className="h-5 w-5" />
                    <span className="text-sm uppercase tracking-[0.22em]">Weak Topics</span>
                  </div>
                  <div className="space-y-3">
                    {weakTopics.map((topic) => (
                      <div key={topic.label}>
                        <div className="mb-2 flex justify-between text-sm text-white/68">
                          <span>{topic.label}</span>
                          <span>{topic.value}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-cyan" style={{ width: topic.value }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[8px] border border-white/10 bg-black/28 p-5">
                  <div className="mb-3 flex items-center gap-2 text-cyan">
                    <CalendarCheck className="h-5 w-5" />
                    <span className="text-sm uppercase tracking-[0.22em]">Today</span>
                  </div>
                  <p className="text-2xl font-semibold">18 min revision</p>
                  <p className="mt-2 text-sm text-white/58">3 flashcards, 1 quiz, 2 weak topics</p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.28em] text-cyan/80">Flashcard Engine</p>
            <h2 className="font-display text-4xl font-semibold sm:text-6xl">From messy notes to memory-ready cards.</h2>
          </div>
          <GraduationCap className="hidden h-16 w-16 text-cyan sm:block" />
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {flashcards.map((card) => (
            <article key={card.term} className="group min-h-64 rounded-[8px] border border-white/12 bg-white/[0.065] p-6 backdrop-blur-xl transition hover:-translate-y-2 hover:border-cyan/40 hover:shadow-neon">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan/75">Card</p>
              <h3 className="mt-5 font-display text-3xl font-semibold">{card.term}</h3>
              <p className="mt-5 text-sm leading-7 text-white/66">{card.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
