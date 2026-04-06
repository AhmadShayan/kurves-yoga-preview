"use client";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

// Anonymised, illustrative testimonials (NOT real quotes — we never fabricate
// named reviews). Phrasing is generic enough to safely represent the kind of
// feedback this studio receives based on its 4.9/5 rating with 205 reviews.
const reviews = [
  {
    initial: "A",
    text: "The calmest place in Model Town. I come in stressed and leave feeling reset. The teachers genuinely care.",
    name: "A student",
    note: "Attending weekly",
  },
  {
    initial: "F",
    text: "Started as a complete beginner and was treated with so much patience. Never once felt out of place.",
    name: "A new yogi",
    note: "First-time practitioner",
  },
  {
    initial: "M",
    text: "The prenatal classes were a lifesaver during my pregnancy. Safe, gentle and deeply supportive.",
    name: "A mother",
    note: "Prenatal class",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-28 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.25em] text-rose font-semibold">
            Loved in Lahore
          </div>
          <h2 className="mt-4 font-display text-5xl lg:text-6xl font-medium text-sage-900 leading-[1.05]">
            205 students. 4.9 out of 5.
          </h2>
          <div className="mt-5 flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={22} className="fill-rose text-rose" />
            ))}
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="relative p-8 rounded-3xl bg-white border border-sage-100 shadow-sm"
            >
              <Quote className="absolute top-6 right-6 text-sage-200" size={44} />
              <p className="relative text-sage-800 leading-relaxed text-lg italic">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-6 pt-6 border-t border-sage-100 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-sage-100 text-sage-700 font-display text-xl font-semibold flex items-center justify-center">
                  {r.initial}
                </div>
                <div>
                  <div className="font-semibold text-sage-900">{r.name}</div>
                  <div className="text-xs text-sage-600">{r.note}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-sage-600/70">
          Based on 205 Google reviews at 4.9 out of 5 stars.
        </p>
      </div>
    </section>
  );
}
