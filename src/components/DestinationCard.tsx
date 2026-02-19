import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Destination } from "@/data/mockData";

const DestinationCard = ({ destination, index = 0 }: { destination: Destination; index?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    viewport={{ once: true }}
  >
    <Link to={`/destinations`} className="group block">
      <div className="relative rounded-xl overflow-hidden shadow-card hover-lift">
        <div className="aspect-[4/5] overflow-hidden">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 fill-secondary text-secondary" />
            <span className="text-sm font-medium text-primary-foreground">{destination.rating}</span>
            <span className="text-xs text-primary-foreground/70">({destination.reviewCount})</span>
          </div>
          <h3 className="text-lg font-display font-semibold text-primary-foreground">{destination.name}</h3>
          <p className="text-sm text-primary-foreground/80">{destination.country}</p>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default DestinationCard;
