import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="container mx-auto px-4 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-6 h-6 text-secondary" />
            <span className="text-xl font-display font-bold">Wanderlust</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Crafting unforgettable travel experiences since 2015. Your adventure starts here.
          </p>
          <div className="flex gap-3 mt-6">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2.5">
            {[["Home", "/"], ["Destinations", "/destinations"], ["Packages", "/packages"]].map(([label, to]) => (
              <Link key={to} to={to} className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Destinations</h4>
          <div className="flex flex-col gap-2.5">
            {["Santorini", "Bali", "Swiss Alps", "Maldives", "Kyoto", "Dubai"].map((d) => (
              <span key={d} className="text-sm text-primary-foreground/70">{d}</span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Contact Us</h4>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
              <Mail className="w-4 h-4 text-secondary" /> hello@wanderlust.com
            </div>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
              <Phone className="w-4 h-4 text-secondary" /> +1 (555) 123-4567
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm text-primary-foreground/50">
        © {new Date().getFullYear()} Wanderlust. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
