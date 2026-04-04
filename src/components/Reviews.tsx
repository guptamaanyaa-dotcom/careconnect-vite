import { Star } from "lucide-react";

const reviews = [
  { name: "Rahul S.", text: "Dr. Gupta is an excellent pulmonologist. His diagnosis was accurate and treatment very effective. Highly recommended!" },
  { name: "Priya M.", text: "Very caring and patient doctor. He explained everything clearly and followed up on my recovery. Best experience." },
  { name: "Amit K.", text: "Visited for asthma management. The clinic is clean and well-organized. Dr. Gupta is very knowledgeable and kind." },
];

const Reviews = () => (
  <section id="reviews" className="py-16 bg-section-alt">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 fade-in">Patient Reviews</h2>
      <p className="text-muted-foreground mb-10 fade-in">What our patients say about us</p>
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {reviews.map((r) => (
          <div key={r.name} className="rounded-xl bg-card border p-6 shadow-sm text-left fade-in">
            <div className="flex gap-0.5 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-3 italic">"{r.text}"</p>
            <p className="text-sm font-semibold text-foreground">— {r.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
