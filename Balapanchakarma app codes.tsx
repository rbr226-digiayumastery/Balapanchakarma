import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, GraduationCap, Heart, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { procedures } from "@/data/procedures";

export default function Index() {
  return (
    <Layout>
      {/* Hero */}
      <section className="soft-gradient">
        <div className="container py-16 md:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-primary text-xs font-medium mb-5">
              <Sparkles className="w-3.5 h-3.5" /> DigiAyuMastery • Dr. Renu B. Rathi
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-primary leading-tight">
              Bala Panchakarma <br /> Clinical Mentor
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Train safely in evidence-based, child-specific Panchakarma. A senior Kaumarbhritya professor — beside every student and therapist.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/procedures">Explore Procedures <ArrowRight className="w-4 h-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/viva">Viva Practice</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-primary" /> Safety-first</span>
              <span className="flex items-center gap-2"><BookOpen className="w-4 h-4 text-primary" /> Evidence-based</span>
              <span className="flex items-center gap-2"><Heart className="w-4 h-4 text-primary" /> Child-centric</span>
            </div>
          </div>

          <div className="relative">
            <div className="silk-card p-6 md:p-8">
              <div className="grid grid-cols-2 gap-4">
                {procedures.slice(0, 4).map((p) => (
                  <Link key={p.id} to={`/procedures/${p.id}`} className="silk-card p-4">
                    <div className="text-xs text-accent font-medium">{p.category}</div>
                    <div className="font-serif text-lg text-primary mt-1">{p.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">{p.ageSuitability}</div>
                  </Link>
                ))}
              </div>
              <Link to="/procedures" className="mt-5 flex items-center justify-center text-sm font-medium text-primary hover:underline">
                View all 10 procedures <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="container py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-primary">Built for serious learners</h2>
          <p className="mt-3 text-muted-foreground">Concise, clinical, and exam-ready — without the noise.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Stethoscope, title: "Top 10 Procedures", desc: "Most-asked, most-practised pediatric Panchakarma procedures with full clinical detail." },
            { icon: GraduationCap, title: "Viva Master", desc: "High-yield viva questions with crisp, examiner-ready answers." },
            { icon: ShieldCheck, title: "Progress Tracker", desc: "Mark mastered procedures and watch your readiness grow — saved on your device." },
          ].map((f) => (
            <div key={f.title} className="silk-card p-6">
              <span className="grid place-items-center w-11 h-11 rounded-lg bg-secondary text-primary mb-4">
                <f.icon className="w-5 h-5" />
              </span>
              <h3 className="font-serif text-xl text-primary">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-16">
        <div className="silk-card hero-gradient p-8 md:p-12 text-center text-primary-foreground">
          <h2 className="font-serif text-3xl md:text-4xl">Begin your clinical journey</h2>
          <p className="mt-3 max-w-xl mx-auto opacity-90">
            Start with a single procedure today. Track progress. Build viva confidence.
          </p>
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <Button asChild size="lg" variant="secondary">
              <Link to="/dashboard">Open Dashboard</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/10">
              <Link to="/contact">Contact Faculty</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
