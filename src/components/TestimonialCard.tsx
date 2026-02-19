import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import type { Testimonial } from "@/data/mockData";

const TestimonialCard = ({ testimonial, index = 0 }: { testimonial: Testimonial; index?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    viewport={{ once: true }}
    className="bg-card rounded-xl p-6 shadow-card hover-lift"
  >
    <Quote className="w-8 h-8 text-secondary/30 mb-3" />
    <p className="text-sm text-muted-foreground leading-relaxed mb-5">"{testimonial.comment}"</p>
    <div className="flex items-center gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i < testimonial.rating ? "fill-secondary text-secondary" : "text-muted"}`} />
      ))}
    </div>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
        {testimonial.avatar}
      </div>
      <div>
        <p className="text-sm font-semibold text-card-foreground">{testimonial.name}</p>
        <p className="text-xs text-muted-foreground">{testimonial.location}</p>
      </div>
    </div>
  </motion.div>
);

export default TestimonialCard;
