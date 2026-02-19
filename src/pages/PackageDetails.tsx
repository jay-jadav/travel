import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Clock, MapPin, Check, ArrowLeft, Users, Calendar } from "lucide-react";
import { packages } from "@/data/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { toast } from "sonner";

const PackageDetails = () => {
  const { id } = useParams();
  const pkg = packages.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [travelers, setTravelers] = useState(1);
  const [date, setDate] = useState("");

  if (!pkg) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-28 text-center">
          <p className="text-muted-foreground">Package not found.</p>
          <Link to="/packages" className="text-primary underline mt-4 inline-block">Back to Packages</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const totalPrice = pkg.price * travelers;

  const handleBooking = () => {
    if (!date) {
      toast.error("Please select a travel date.");
      return;
    }
    toast.success(`Booking request submitted for ${pkg.title}! Total: $${totalPrice}`);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-28 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <Link to="/packages" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Packages
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl overflow-hidden mb-8">
                <img src={pkg.image} alt={pkg.title} className="w-full aspect-[16/9] object-cover" />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1 rounded-full">{pkg.category}</span>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-secondary text-secondary" />
                    <span className="font-medium">{pkg.rating}</span>
                    <span className="text-muted-foreground">({pkg.reviewCount} reviews)</span>
                  </div>
                </div>

                <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">{pkg.title}</h1>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{pkg.destination}</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{pkg.duration}</span>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-8">{pkg.description}</p>

                {/* Highlights */}
                <div className="mb-8">
                  <h2 className="text-xl font-display font-semibold mb-4">Highlights</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {pkg.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-success shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Itinerary */}
                <div className="mb-8">
                  <h2 className="text-xl font-display font-semibold mb-4">Itinerary</h2>
                  <div className="space-y-4">
                    {pkg.itinerary.map((day) => (
                      <div key={day.day} className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-sm font-bold text-primary">D{day.day}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm mb-1">{day.title}</h3>
                          <p className="text-sm text-muted-foreground">{day.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* What's Included */}
                <div className="mb-8">
                  <h2 className="text-xl font-display font-semibold mb-4">What's Included</h2>
                  <div className="flex flex-wrap gap-2">
                    {pkg.includes.map((item, i) => (
                      <span key={i} className="bg-muted px-3 py-1.5 rounded-lg text-sm">{item}</span>
                    ))}
                  </div>
                </div>

                {/* Reviews */}
                <div>
                  <h2 className="text-xl font-display font-semibold mb-4">Reviews</h2>
                  <div className="space-y-4">
                    {pkg.reviews.map((review, i) => (
                      <div key={i} className="bg-card rounded-xl p-5 shadow-card">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-sm">{review.name}</span>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, j) => (
                              <Star key={j} className={`w-3.5 h-3.5 ${j < review.rating ? "fill-secondary text-secondary" : "text-muted"}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.comment}</p>
                        <p className="text-xs text-muted-foreground/60 mt-2">{review.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl p-6 shadow-card sticky top-24"
              >
                <div className="mb-6">
                  <span className="text-xs text-muted-foreground">From</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-primary">${pkg.price}</span>
                    <span className="text-sm text-muted-foreground">/ person</span>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Travel Date</label>
                    <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="bg-transparent text-sm outline-none flex-1"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Travelers</label>
                    <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <select
                        value={travelers}
                        onChange={(e) => setTravelers(Number(e.target.value))}
                        className="bg-transparent text-sm outline-none flex-1"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? "Traveler" : "Travelers"}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-4 mb-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">${pkg.price} × {travelers} travelers</span>
                    <span className="font-medium">${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service fee</span>
                    <span className="font-medium">$0</span>
                  </div>
                  <div className="flex justify-between font-semibold pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">${totalPrice}</span>
                  </div>
                </div>

                <Link
                  to={`/booking?package=${pkg.id}`}
                  className="w-full bg-secondary text-secondary-foreground py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity block text-center"
                >
                  Book Now
                </Link>

                <p className="text-xs text-center text-muted-foreground mt-3">Free cancellation up to 48 hours before</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PackageDetails;
