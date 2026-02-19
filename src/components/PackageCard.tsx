import { Star, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { TourPackage } from "@/data/mockData";

const PackageCard = ({ pkg, index = 0 }: { pkg: TourPackage; index?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    viewport={{ once: true }}
  >
    <Link to={`/packages/${pkg.id}`} className="group block">
      <div className="bg-card rounded-xl overflow-hidden shadow-card hover-lift">
        <div className="aspect-[16/10] overflow-hidden relative">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 right-3 bg-secondary text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full">
            {pkg.category}
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{pkg.destination}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{pkg.duration}</span>
          </div>
          <h3 className="font-display font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
            {pkg.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{pkg.description}</p>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs text-muted-foreground">From </span>
              <span className="text-xl font-bold text-primary">${pkg.price}</span>
              <span className="text-xs text-muted-foreground"> /person</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-secondary text-secondary" />
              <span className="text-sm font-medium">{pkg.rating}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default PackageCard;
