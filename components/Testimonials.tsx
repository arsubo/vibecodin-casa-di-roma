import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-24 bg-background-light dark:bg-background-dark/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-background-dark p-8 rounded-2xl border border-primary/10 flex flex-col">
              <div className="flex text-primary mb-4">
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
              </div>
              <p className="text-slate-300 italic mb-6">"{testimonial.quote}"</p>
              <div className="mt-auto">
                <p className="text-white font-bold">{testimonial.author}</p>
                <p className="text-primary text-sm uppercase tracking-tighter">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
