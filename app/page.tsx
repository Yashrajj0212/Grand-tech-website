"use client";

import { useEffect, useState } from "react";

import WhatsAppButton from "@/components/WhatsAppButton";

import {
  AirVent,
  Refrigerator,
  WashingMachine,
  Tv,
  Microwave,
  Droplets,
  Phone,
  MapPin,
  Clock,
  Star,
  X,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import CountUp from "react-countup";
import { TypeAnimation } from "react-type-animation";

const services = [
  {
    title: "AC Repair",
    description: "Installation, gas filling, and servicing.",
    icon: AirVent,
  },
  {
    title: "Refrigerator Repair",
    description: "Cooling and compressor issues.",
    icon: Refrigerator,
  },
  {
    title: "Washing Machine",
    description: "Fully automatic and semi-automatic repairs.",
    icon: WashingMachine,
  },
  {
    title: "TV Repair",
    description: "LED, LCD, and Smart TV servicing.",
    icon: Tv,
  },
  {
    title: "Microwave Repair",
    description: "Heating and electrical repairs.",
    icon: Microwave,
  },
  {
    title: "RO Service",
    description: "Water purifier installation and maintenance.",
    icon: Droplets,
  },
];

const reviews = [
  {
    name: "Rahul Kumar",
    review:
      "Excellent AC repair service. Technician arrived on time and solved the issue quickly.",
  },
  {
    name: "Pooja Sharma",
    review:
      "Very professional TV repair service. Affordable and reliable.",
  },
  {
    name: "Amit Singh",
    review:
      "Fast doorstep service with genuine spare parts. Highly recommended.",
  },
];

export default function Home() {
  const [currentReview, setCurrentReview] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) =>
        prev === reviews.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", mouseMove);

    return () =>
      window.removeEventListener("mousemove", mouseMove);
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">

      {/* Glow Cursor */}
      <div
        className="pointer-events-none fixed z-[999] h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl"
        style={{
          left: mousePosition.x - 80,
          top: mousePosition.y - 80,
        }}
      />

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold text-cyan-400">
              Grand Tech
            </h1>

            <p className="text-xs text-slate-400">
              Marketing & Services
            </p>
          </div>

          <div className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#services" className="hover:text-cyan-400">
              Services
            </a>

            <a href="#about" className="hover:text-cyan-400">
              About
            </a>

            <a href="#reviews" className="hover:text-cyan-400">
              Reviews
            </a>

            <a href="#contact" className="hover:text-cyan-400">
              Contact
            </a>
          </div>

          <a
            href="tel:+918936882288"
            className="rounded-xl bg-cyan-400 px-5 py-2 font-semibold text-black transition hover:scale-105 hover:bg-cyan-300"
          >
            Call Now
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 py-28 md:py-36">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="mb-6 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            Trusted Home Appliance Services in Hajipur
          </p>

          <h2 className="max-w-5xl text-4xl font-bold leading-tight md:text-7xl">
            <TypeAnimation
              sequence={[
                "Trusted Home Appliance Repair",
                2000,
                "Fast Doorstep Service",
                2000,
                "Expert Technicians in Hajipur",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            Authorized multi-brand service center partnered
            with leading brands like Philips, Acer,
            Borosil, Cello and more.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button
              onClick={() => setShowPopup(true)}
              className="rounded-2xl bg-cyan-400 px-7 py-4 font-semibold text-black transition hover:scale-105 hover:bg-cyan-300"
            >
              Book a Service
            </button>

            <a
              href="#services"
              className="rounded-2xl border border-slate-700 px-7 py-4 font-semibold transition hover:scale-105 hover:bg-slate-900"
            >
              View Services
            </a>
          </div>
        </motion.div>
      </section>

      {/* Counters */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-3">

          {[
            { number: 500, label: "Happy Customers" },
            { number: 1200, label: "Services Completed" },
            { number: 5, label: "Years Experience" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl"
            >
              <h3 className="text-5xl font-bold text-cyan-400">
                <CountUp end={item.number} duration={3} />+
              </h3>

              <p className="mt-3 text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="mb-14 text-center">
          <h3 className="text-4xl font-bold">
            Our Services
          </h3>

          <p className="mt-4 text-slate-400">
            Expert repair support for all major home appliances.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                whileHover={{
                  scale: 1.05,
                  rotate: 1,
                }}
                key={service.title}
                className="group cursor-pointer rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(34,211,238,0.2)]"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-cyan-500/10 p-4 text-cyan-400 transition group-hover:scale-110">
                  <Icon className="h-8 w-8" />
                </div>

                <h4 className="text-2xl font-semibold">
                  {service.title}
                </h4>

                <p className="mt-3 leading-7 text-slate-400">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="bg-slate-900/50 px-6 py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">

          <div>
            <h3 className="text-4xl font-bold">
              Why Choose Us?
            </h3>

            <p className="mt-8 leading-8 text-slate-300">
              Grand Tech Marketing & Services provides
              trusted multi-brand repair services with
              experienced technicians, transparent pricing,
              and quick doorstep support.
            </p>
          </div>

          <div className="space-y-5">
            {[
              "Experienced technicians",
              "Affordable pricing",
              "Doorstep service",
              "Genuine spare parts",
              "Quick response",
            ].map((item) => (
              <motion.div
                whileHover={{ x: 8 }}
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <Star className="h-5 w-5 text-cyan-400" />

                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Auto Sliding Reviews */}
      <section
        id="reviews"
        className="mx-auto max-w-5xl px-6 py-24"
      >
        <div className="mb-14 text-center">
          <h3 className="text-4xl font-bold">
            Customer Reviews
          </h3>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentReview}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center"
          >
            <Star className="mx-auto mb-5 h-8 w-8 text-yellow-400" />

            <p className="text-lg leading-8 text-slate-300">
              “{reviews[currentReview].review}”
            </p>

            <h4 className="mt-6 text-xl font-semibold text-cyan-400">
              {reviews[currentReview].name}
            </h4>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-14">
          <h3 className="text-4xl font-bold">
            Contact Us
          </h3>

          <div className="mt-10 grid gap-8 md:grid-cols-3">

            <div className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 text-cyan-400" />

              <div>
                <p className="font-semibold">
                  Phone
                </p>

                <p className="text-slate-400">
                  +91 89368 82288 /
                  +91 93041 12345
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 text-cyan-400" />

              <div>
                <p className="font-semibold">
                  Address
                </p>

                <p className="text-slate-400">
                  Raj Niketan, Chaurasia Road,
                  Yusufpur, Hajipur, Bihar - 844101
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 text-cyan-400" />

              <div>
                <p className="font-semibold">
                  Working Hours
                </p>

                <p className="text-slate-400">
                  Mon - Sun, 9AM - 6PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maps */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="mb-10 text-center">
          <h3 className="text-4xl font-bold">
            Find Us
          </h3>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10">
          <iframe
            src="https://maps.google.com/maps?q=Grand%20Tech%20Marketing%20and%20Services%20Hajipur&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
          />
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://maps.app.goo.gl/hX2xs2SZJu5VZF6d7?g_st=aw"
            target="_blank"
            className="inline-block rounded-2xl bg-cyan-400 px-7 py-4 font-semibold text-black transition hover:scale-105 hover:bg-cyan-300"
          >
            Open in Google Maps
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Grand Tech Marketing &
        Services. All rights reserved.
      </footer>

      {/* Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="w-full max-w-md rounded-3xl bg-slate-900 p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-2xl font-bold">
                  Book Service
                </h3>

                <button
                  onClick={() => setShowPopup(false)}
                >
                  <X />
                </button>
              </div>

              <p className="mb-6 text-slate-400">
                Contact us instantly on WhatsApp.
              </p>

              <a
                href="https://wa.me/918936882288?text=Hello%20I%20want%20to%20book%20a%20service"
                target="_blank"
                className="block rounded-2xl bg-cyan-400 px-6 py-4 text-center font-semibold text-black transition hover:bg-cyan-300"
              >
                Continue to WhatsApp
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp */}
      <WhatsAppButton />
    </main>
  );
}