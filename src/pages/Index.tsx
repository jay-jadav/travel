import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, DollarSign, ArrowRight, Compass, Shield, Headphones } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";
import { destinations, packages, testimonials } from "@/data/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DestinationCard from "@/components/DestinationCard";
import PackageCard from "@/components/PackageCard";
import TestimonialCard from "@/components/TestimonialCard";

const Index = () => {
  const [searchLocation, setSearchLocation] = useState("");

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Travel destination" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative container mx-auto px-4 lg:px-8 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4">Explore the World</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground leading-tight mb-6">
              Discover Your Next <span className="italic">Adventure</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-10 max-w-lg">
              Handcrafted travel experiences to the world's most breathtaking destinations. Your journey begins here.
            </p>
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-card rounded-2xl p-3 shadow-elevated max-w-4xl flex flex-col md:flex-row gap-3"
          >
            <div className="flex-1 flex items-center gap-2 px-4 py-2 rounded-xl bg-muted">
              <MapPin className="w-5 h-5 text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="bg-transparent w-full text-sm outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted">
              <Calendar className="w-5 h-5 text-muted-foreground shrink-0" />
              <input type="text" placeholder="When?" className="bg-transparent w-24 text-sm outline-none text-foreground placeholder:text-muted-foreground" />
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted">
              <DollarSign className="w-5 h-5 text-muted-foreground shrink-0" />
              <input type="text" placeholder="Budget" className="bg-transparent w-20 text-sm outline-none text-foreground placeholder:text-muted-foreground" />
            </div>
            <Link
              to="/packages"
              className="bg-secondary text-secondary-foreground px-8 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shrink-0"
            >
              <Search className="w-4 h-4" /> Search
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Compass, title: "Curated Experiences", desc: "Hand-picked destinations and itineraries crafted by travel experts." },
              { icon: Shield, title: "Secure Booking", desc: "100% secure payments with free cancellation up to 48 hours." },
              { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock assistance throughout your journey." },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center p-6"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2">Top Destinations</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold">Explore the World</h2>
            </div>
            <Link to="/destinations" className="hidden md:flex items-center gap-1 text-sm font-medium text-primary hover:text-secondary transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {destinations.map((d, i) => (
              <DestinationCard key={d.id} destination={d} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2">Best Sellers</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold">Popular Packages</h2>
            </div>
            <Link to="/packages" className="hidden md:flex items-center gap-1 text-sm font-medium text-primary hover:text-secondary transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.slice(0, 3).map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-2">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold">What Our Travelers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden">
            <img src={heroImage} alt="Travel" className="w-full h-64 md:h-80 object-cover" />
            <div className="absolute inset-0 bg-gradient-hero flex items-center justify-center text-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
                  Ready for Your Next Adventure?
                </h2>
                <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
                  Browse our packages and start planning the trip of a lifetime.
                </p>
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  Explore Packages <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
