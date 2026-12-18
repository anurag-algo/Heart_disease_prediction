import { Braces, Cpu, Database, Server } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'

const technologies = [
  { icon: Cpu, title: 'KNN classifier', text: 'The educational prediction engine uses a K-Nearest Neighbors classifier.' },
  { icon: Braces, title: 'Scikit-learn', text: 'The model pipeline uses Scikit-learn, including preprocessing steps.' },
  { icon: Server, title: 'FastAPI backend', text: 'A FastAPI service exposes the model through versioned API endpoints.' },
  { icon: Database, title: 'React frontend', text: 'React provides the responsive, accessible interface for model inputs.' },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About the project"
          title="A transparent educational machine learning demo"
          description="This application demonstrates how health-related measurements can be processed through a machine learning model. It is not a clinical screening or diagnostic tool."
          centered
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-slate-200 p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 rounded-[1.75rem] bg-slate-900 p-6 text-slate-200 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-300">Model pipeline</p>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300">
              The original pipeline applies feature scaling and one-hot encodes categorical input features before passing the prepared data to the KNN classifier.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Experimental context</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              A reported 87% result is experimental project evaluation, not a guarantee of real-world performance or clinical reliability.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
