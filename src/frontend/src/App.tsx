import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContactForm } from "@/hooks/useQueries";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  DollarSign,
  Headphones,
  Loader2,
  Menu,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Tag,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

/* ─── Types ─────────────────────────────────────────────────── */
type FormState = "idle" | "loading" | "success" | "error";
type Page = "home" | "explore";

/* ─── Nav Links ─────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "Home", href: "#home", ocid: "nav.home.link" },
  { label: "About", href: "#about", ocid: "nav.about.link" },
  { label: "Services", href: "#services", ocid: "nav.services.link" },
  { label: "Contact", href: "#contact", ocid: "nav.contact.link" },
];

/* ─── Services Data ─────────────────────────────────────────── */
const SERVICES = [
  {
    icon: ShoppingBag,
    title: "Premium Products",
    description:
      "Explore our wide range of high-quality products curated to meet your every need — from everyday essentials to exclusive finds.",
    accent: true,
  },
  {
    icon: Tag,
    title: "Best Deals",
    description:
      "Get the most value for your money with our exclusive deals, seasonal offers, and loyalty rewards.",
    accent: false,
  },
  {
    icon: Star,
    title: "Top Brands",
    description:
      "Shop from a handpicked selection of trusted brands that consistently deliver quality and style.",
    accent: false,
  },
  {
    icon: Headphones,
    title: "Customer Care",
    description:
      "Our dedicated support team is here to assist you before, during, and after every purchase.",
    accent: false,
  },
];

/* ─── Why Choose Us ─────────────────────────────────────────── */
const STRENGTHS = [
  {
    icon: ShoppingBag,
    title: "Wide Selection",
    desc: "Thousands of products across every category, so you always find what you're looking for.",
    stat: "5K+",
    statLabel: "products",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    desc: "Every item is verified for quality. Shop with confidence knowing you're getting the best.",
    stat: "100%",
    statLabel: "quality checked",
  },
  {
    icon: DollarSign,
    title: "Best Prices",
    desc: "Competitive pricing and regular promotions ensure you always get maximum value.",
    stat: "0",
    statLabel: "hidden fees",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Our team is always available to help you with any questions or concerns.",
    stat: "24/7",
    statLabel: "availability",
  },
];

/* ─── Fade-in variants ──────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── Navbar ─────────────────────────────────────────────────── */
function Navbar({ onExplore }: { onExplore: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useState(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  });

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group"
          data-ocid="nav.home.link"
        >
          <div className="w-8 h-8 bg-amber rounded flex items-center justify-center shadow-amber-glow">
            <ShoppingBag
              className="w-4 h-4 text-background"
              strokeWidth={2.5}
            />
          </div>
          <span className="font-display font-black text-xl tracking-tight">
            <span className="text-foreground">Ismael</span>
            <span className="text-amber"> Express</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-ocid={link.ocid}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-secondary"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              data-ocid="nav.explore.link"
              onClick={onExplore}
              className="px-4 py-2 text-sm font-medium text-amber hover:text-amber-bright transition-colors rounded-md hover:bg-amber/10"
            >
              Explore Products
            </button>
          </li>
          <li>
            <a href="#contact">
              <Button
                size="sm"
                className="ml-2 bg-amber text-background font-semibold hover:bg-amber-bright border-0 shadow-amber-glow"
              >
                Shop Now
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md hover:bg-secondary transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-card border-b border-border overflow-hidden"
          >
            <ul className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid={link.ocid}
                    className="block px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  data-ocid="nav.explore.link"
                  onClick={() => {
                    setOpen(false);
                    onExplore();
                  }}
                  className="block w-full text-left px-4 py-3 text-sm font-medium text-amber hover:text-amber-bright hover:bg-amber/10 rounded-md transition-colors"
                >
                  Explore Products
                </button>
              </li>
              <li className="mt-2">
                <Button
                  className="w-full bg-amber text-background font-semibold hover:bg-amber-bright border-0"
                  onClick={() => {
                    setOpen(false);
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Shop Now
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─── Hero ──────────────────────────────────────────────────── */
function HeroSection({ onExplore }: { onExplore: () => void }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hero-bg overflow-hidden noise-overlay"
    >
      {/* Decorative diagonal stripe */}
      <div className="absolute inset-0 section-stripe opacity-60" />

      {/* Large decorative shopping bag silhouette */}
      <div className="absolute right-0 bottom-0 w-1/2 h-full flex items-end justify-end opacity-5 pointer-events-none select-none overflow-hidden">
        <ShoppingBag
          className="w-full h-auto max-w-3xl text-amber"
          strokeWidth={0.3}
        />
      </div>

      {/* Diagonal accent line */}
      <div className="absolute top-1/3 right-1/4 w-px h-64 bg-amber/30 rotate-[25deg] hidden lg:block" />
      <div className="absolute top-1/4 right-1/3 w-px h-48 bg-amber/15 rotate-[25deg] hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-amber/40 text-amber bg-amber/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
              Your Trusted Online Store
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="font-display text-6xl sm:text-7xl lg:text-8xl font-black leading-none tracking-tight mb-6"
          >
            <span className="block text-foreground">Shop.</span>
            <span className="block text-amber">Discover.</span>
            <span className="block text-foreground">Enjoy.</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed"
          >
            Ismael Express brings you the best products at unbeatable prices.
            From everyday essentials to special finds — we have everything you
            need.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            custom={3}
            className="flex flex-wrap gap-4"
          >
            <a href="#contact">
              <Button
                size="lg"
                data-ocid="hero.primary_button"
                className="bg-amber text-background font-bold text-base hover:bg-amber-bright border-0 shadow-amber-glow px-8 h-12 group"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              data-ocid="hero.explore.button"
              onClick={onExplore}
              className="border-border text-foreground hover:bg-secondary font-semibold text-base px-8 h-12"
            >
              Explore Products
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            custom={4}
            className="mt-16 flex flex-wrap gap-8"
          >
            {[
              { value: "5K+", label: "Products Available" },
              { value: "99%", label: "Happy Customers" },
              { value: "24/7", label: "Customer Support" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-black text-amber">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── About ─────────────────────────────────────────────────── */
function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-bold tracking-widest uppercase text-amber mb-4"
            >
              About Us
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl sm:text-5xl font-black leading-tight text-foreground mb-6"
            >
              Bringing you the best{" "}
              <span className="text-amber">one product</span> at a time
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground leading-relaxed text-base mb-6"
            >
              Ismael Express is a dedicated retail company committed to offering
              quality products at affordable prices for everyone. Founded on the
              belief that every customer matters, we go the extra mile to ensure
              your satisfaction.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground leading-relaxed text-base mb-8"
            >
              From everyday items to premium finds, our team of passionate
              sellers and product specialists ensures you always find what you
              need — at the right price.
            </motion.p>
            <motion.div variants={fadeUp}>
              <a href="#contact">
                <Button
                  variant="outline"
                  className="border-amber/50 text-amber hover:bg-amber/10 font-semibold"
                >
                  Get in Touch
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Right: visual card grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              {
                icon: ShoppingBag,
                label: "Product Range",
                sub: "5,000+ items",
              },
              { icon: Star, label: "Top Brands", sub: "100+ partners" },
              { icon: Tag, label: "Daily Deals", sub: "New every day" },
              {
                icon: Shield,
                label: "Buyer Protection",
                sub: "100% guaranteed",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-card border border-border rounded-lg p-5 card-glow transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-md bg-amber/15 flex items-center justify-center mb-3 group-hover:bg-amber/25 transition-colors">
                  <item.icon className="w-5 h-5 text-amber" />
                </div>
                <p className="font-display font-bold text-foreground text-sm">
                  {item.label}
                </p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  {item.sub}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Services ──────────────────────────────────────────────── */
function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute inset-0 section-stripe opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold tracking-widest uppercase text-amber mb-4"
          >
            What We Offer
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl font-black text-foreground mb-4"
          >
            Our Services
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-muted-foreground max-w-xl mx-auto"
          >
            Everything you need in one place — quality products, great deals,
            and a shopping experience designed around you.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.title}
              variants={fadeUp}
              custom={i}
              className={`relative rounded-xl p-6 border transition-all duration-300 card-glow group cursor-default ${
                svc.accent
                  ? "bg-amber border-amber/40 text-background"
                  : "bg-background border-border hover:border-amber/30"
              }`}
            >
              {svc.accent && (
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-bold uppercase tracking-widest bg-background/20 px-2 py-0.5 rounded-full">
                    Popular
                  </span>
                </div>
              )}
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                  svc.accent
                    ? "bg-background/20"
                    : "bg-amber/15 group-hover:bg-amber/25 transition-colors"
                }`}
              >
                <svc.icon
                  className={`w-6 h-6 ${svc.accent ? "text-background" : "text-amber"}`}
                />
              </div>
              <h3
                className={`font-display font-bold text-lg mb-2 ${
                  svc.accent ? "text-background" : "text-foreground"
                }`}
              >
                {svc.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  svc.accent ? "text-background/80" : "text-muted-foreground"
                }`}
              >
                {svc.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Why Choose Us ─────────────────────────────────────────── */
function WhyUsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold tracking-widest uppercase text-amber mb-4"
          >
            Why Ismael Express
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl font-black text-foreground mb-4"
          >
            The Ismael Shopping Experience
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-muted-foreground max-w-xl mx-auto"
          >
            We don't just sell products — we deliver satisfaction, value, and a
            seamless shopping experience every time.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STRENGTHS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="bg-card border border-border rounded-xl p-6 card-glow transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-lg bg-amber/15 flex items-center justify-center mb-4 group-hover:bg-amber/25 transition-colors">
                <item.icon className="w-5 h-5 text-amber" />
              </div>
              <p className="font-display text-3xl font-black text-amber mb-0.5">
                {item.stat}
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                {item.statLabel}
              </p>
              <h3 className="font-display font-bold text-base text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ─────────────────────────────────────────────────── */
function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const mutation = useSubmitContactForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setFormState("loading");
    try {
      await mutation.mutateAsync({ name, email, message });
      setFormState("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setFormState("error");
    }
  };

  const resetForm = () => setFormState("idle");

  return (
    <section id="contact" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute inset-0 section-stripe opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-bold tracking-widest uppercase text-amber mb-4"
            >
              Contact Us
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl sm:text-5xl font-black text-foreground leading-tight mb-6"
            >
              Ready to shop? <span className="text-amber">Let's talk.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground leading-relaxed mb-10"
            >
              Have a question about a product or need help with your order? Our
              team typically responds within 2 hours during business days.
            </motion.p>

            <motion.div variants={stagger} className="space-y-5">
              {[
                {
                  icon: Store,
                  label: "Store",
                  value: "Open nationwide",
                },
                {
                  icon: Headphones,
                  label: "Support",
                  value: "Available 24 hours, 7 days",
                },
                {
                  icon: Zap,
                  label: "Response Time",
                  value: "Within 2 business hours",
                },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber/15 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-amber" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <div className="bg-background border border-border rounded-2xl p-8">
              <AnimatePresence mode="wait">
                {formState === "success" ? (
                  <motion.div
                    key="success"
                    data-ocid="contact.success_state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-foreground mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                      Thanks for reaching out. Our team will get back to you
                      within 2 business hours.
                    </p>
                    <Button
                      variant="outline"
                      onClick={resetForm}
                      className="border-border hover:bg-secondary"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div>
                      <Label
                        htmlFor="contact-name"
                        className="text-sm font-semibold text-foreground mb-2 block"
                      >
                        Full Name
                      </Label>
                      <Input
                        id="contact-name"
                        data-ocid="contact.name.input"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="bg-card border-border focus:border-amber/60 focus:ring-amber/30 h-11"
                        disabled={formState === "loading"}
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="contact-email"
                        className="text-sm font-semibold text-foreground mb-2 block"
                      >
                        Email Address
                      </Label>
                      <Input
                        id="contact-email"
                        data-ocid="contact.email.input"
                        type="email"
                        placeholder="john@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="bg-card border-border focus:border-amber/60 focus:ring-amber/30 h-11"
                        disabled={formState === "loading"}
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="contact-message"
                        className="text-sm font-semibold text-foreground mb-2 block"
                      >
                        Message
                      </Label>
                      <Textarea
                        id="contact-message"
                        data-ocid="contact.message.textarea"
                        placeholder="Tell us about what you're looking for — product name, quantity, budget..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        rows={5}
                        className="bg-card border-border focus:border-amber/60 focus:ring-amber/30 resize-none"
                        disabled={formState === "loading"}
                      />
                    </div>

                    {/* Error state */}
                    <AnimatePresence>
                      {formState === "error" && (
                        <motion.div
                          data-ocid="contact.error_state"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/30"
                        >
                          <AlertCircle className="w-4 h-4 text-destructive shrink-0" />
                          <p className="text-sm text-destructive">
                            Something went wrong. Please try again.
                          </p>
                          <button
                            type="button"
                            onClick={resetForm}
                            className="ml-auto text-destructive hover:opacity-70 transition-opacity"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={formState === "loading"}
                      className="w-full h-12 bg-amber text-background font-bold text-base hover:bg-amber-bright border-0 shadow-amber-glow"
                    >
                      {formState === "loading" ? (
                        <>
                          <Loader2
                            data-ocid="contact.loading_state"
                            className="w-4 h-4 mr-2 animate-spin"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────── */
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-amber rounded flex items-center justify-center">
                <ShoppingBag
                  className="w-4 h-4 text-background"
                  strokeWidth={2.5}
                />
              </div>
              <span className="font-display font-black text-xl tracking-tight">
                <span className="text-foreground">Ismael</span>
                <span className="text-amber"> Express</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Your trusted partner for quality products, unbeatable prices, and
              an exceptional shopping experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-sm tracking-widest uppercase text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-amber transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-sm tracking-widest uppercase text-foreground mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {SERVICES.map((svc) => (
                <li key={svc.title}>
                  <span className="text-sm text-muted-foreground">
                    {svc.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {year} Ismael Express. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── Top Brands Data ───────────────────────────────────────── */
const TOP_BRANDS = [
  {
    name: "JOS. A. BANK",
    logo: "/assets/generated/jos-a-bank-logo-transparent.dim_300x150.png",
    description: "Premium menswear & tailored suits for the modern gentleman.",
    tag: "Menswear",
  },
  {
    name: "Ralph Lauren",
    logo: "/assets/generated/ralph-lauren-logo-transparent.dim_300x150.png",
    description: "Iconic American luxury fashion, lifestyle, and home goods.",
    tag: "Luxury Fashion",
  },
];

/* ─── Product Categories ────────────────────────────────────── */
const PRODUCT_CATEGORIES = [
  {
    icon: ShoppingBag,
    name: "Men's Clothing",
    count: "240+ items",
    color: "from-blue-900/40 to-blue-800/20",
  },
  {
    icon: Sparkles,
    name: "Women's Fashion",
    count: "310+ items",
    color: "from-rose-900/40 to-rose-800/20",
  },
  {
    icon: Tag,
    name: "Accessories",
    count: "180+ items",
    color: "from-amber/20 to-amber/10",
  },
  {
    icon: Star,
    name: "Premium Brands",
    count: "50+ brands",
    color: "from-purple-900/40 to-purple-800/20",
  },
  {
    icon: Shield,
    name: "Footwear",
    count: "120+ styles",
    color: "from-green-900/40 to-green-800/20",
  },
  {
    icon: Zap,
    name: "New Arrivals",
    count: "Updated daily",
    color: "from-orange-900/40 to-orange-800/20",
  },
];

/* ─── Explore Products Page ─────────────────────────────────── */
function ExploreProductsPage({ onBack }: { onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 60 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="min-h-screen bg-background text-foreground"
    >
      {/* ── Explore Navbar ── */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border shadow-lg">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-amber rounded flex items-center justify-center shadow-amber-glow">
              <ShoppingBag
                className="w-4 h-4 text-background"
                strokeWidth={2.5}
              />
            </div>
            <span className="font-display font-black text-xl tracking-tight">
              <span className="text-foreground">Ismael</span>
              <span className="text-amber"> Express</span>
            </span>
            <span className="hidden sm:block ml-2 px-2 py-0.5 rounded-full bg-amber/15 text-amber text-xs font-bold tracking-widest uppercase">
              Products
            </span>
          </div>

          {/* Back button */}
          <Button
            variant="outline"
            data-ocid="explore.back.button"
            onClick={onBack}
            className="border-border text-foreground hover:bg-secondary hover:border-amber/40 font-semibold gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Home</span>
            <span className="sm:hidden">Back</span>
          </Button>
        </nav>
      </header>

      {/* ── Hero Banner ── */}
      <section className="relative overflow-hidden bg-card py-20 noise-overlay">
        <div className="absolute inset-0 section-stripe opacity-40" />
        <div className="absolute right-0 bottom-0 w-1/3 h-full flex items-end justify-end opacity-5 pointer-events-none">
          <ShoppingBag className="w-full h-auto text-amber" strokeWidth={0.3} />
        </div>
        <div className="absolute top-1/3 right-1/4 w-px h-48 bg-amber/25 rotate-[25deg] hidden lg:block" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-amber/40 text-amber bg-amber/10 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
              Curated Collection
            </motion.span>
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-display text-5xl sm:text-6xl font-black leading-none tracking-tight mb-5"
            >
              <span className="block text-foreground">Explore</span>
              <span className="block text-amber">Our Products</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-lg text-muted-foreground max-w-lg leading-relaxed"
            >
              Browse our handpicked selection of premium brands, top deals, and
              the latest arrivals — all in one place.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Top Brands Section ── */}
      <section
        data-ocid="explore.top_brands.section"
        className="py-20 bg-background"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-12"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-bold tracking-widest uppercase text-amber mb-3"
            >
              Featured Partnerships
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl font-black text-foreground mb-3"
            >
              Top Brands
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground max-w-lg"
            >
              We partner with the world's most trusted names in fashion and
              lifestyle to bring you only the best.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TOP_BRANDS.map((brand, i) => (
              <motion.div
                key={brand.name}
                data-ocid={`explore.brand.item.${i + 1}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="bg-card border border-border rounded-2xl overflow-hidden card-glow transition-all duration-300 group"
              >
                {/* Logo area — white bg for clean brand logo display */}
                <div className="bg-white flex items-center justify-center px-10 py-10 border-b border-border/30">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="h-20 w-auto object-contain"
                  />
                </div>

                {/* Brand info */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-display font-black text-xl text-foreground">
                      {brand.name}
                    </h3>
                    <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber/15 text-amber border border-amber/25">
                      {brand.tag}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {brand.description}
                  </p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber hover:text-amber-bright transition-colors group-hover:gap-3"
                  >
                    View Collection
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOS. A. BANK Products ── */}
      <section
        data-ocid="explore.josbank.section"
        className="py-20 bg-background"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Brand Logo Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center mb-12"
          >
            <div className="bg-white rounded-2xl px-12 py-8 border border-border shadow-sm mb-6 inline-flex items-center justify-center">
              <img
                src="/assets/generated/jos-a-bank-logo-transparent.dim_300x150.png"
                alt="JOS. A. BANK logo"
                className="h-20 w-auto object-contain max-w-xs"
              />
            </div>
            <p className="text-xs font-bold tracking-widest uppercase text-amber mb-2">
              Featured Brand
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-foreground text-center mb-3">
              JOS. A. BANK Collection
            </h2>
            <p className="text-muted-foreground max-w-lg text-center">
              Premium menswear and tailored suits for the modern gentleman.
            </p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              data-ocid="explore.josbank.item.1"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-card border border-border rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:border-amber/40 hover:shadow-lg"
            >
              <div className="bg-white h-80 flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/uploads/suit-1.png"
                  alt="Premium Suit Blazer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display font-bold text-lg text-foreground">
                    Premium Blazer
                  </h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber/15 text-amber border border-amber/25">
                    New
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Tailored-fit blazer in a classic neutral tone. Perfect for
                  business or smart casual.
                </p>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber hover:text-amber-bright transition-colors group-hover:gap-3"
                >
                  View Details
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Product Categories ── */}
      <section className="py-20 bg-card relative overflow-hidden">
        <div className="absolute inset-0 section-stripe opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-12"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-bold tracking-widest uppercase text-amber mb-3"
            >
              Shop by Category
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl font-black text-foreground mb-3"
            >
              Browse Collections
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground max-w-lg"
            >
              Explore our full catalog — from tailored suits to everyday
              essentials.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCT_CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                whileHover={{ scale: 1.02 }}
                className={`relative rounded-xl p-6 border border-border/50 bg-gradient-to-br ${cat.color} cursor-pointer group transition-all duration-300 hover:border-amber/30`}
              >
                <div className="w-12 h-12 rounded-lg bg-background/30 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-amber/20 transition-colors">
                  <cat.icon className="w-6 h-6 text-amber" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-1">
                  {cat.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {cat.count}
                </p>
                <div className="flex items-center gap-1 text-xs font-semibold text-amber opacity-0 group-hover:opacity-100 transition-opacity">
                  Browse Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coming Soon Banner ── */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative rounded-3xl overflow-hidden bg-card border border-amber/25 p-10 sm:p-14 text-center"
          >
            <div className="absolute inset-0 section-stripe opacity-20" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-amber/40 text-amber bg-amber/10 mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Coming Soon
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-foreground mb-4">
                More Products <span className="text-amber">On The Way</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
                We're constantly expanding our catalog with new brands, seasonal
                collections, and exclusive deals. Stay tuned — the best is yet
                to come.
              </p>
              <Button
                onClick={onBack}
                className="bg-amber text-background font-bold hover:bg-amber-bright border-0 shadow-amber-glow px-8 h-12"
              >
                Back to Home
                <ArrowLeft className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Explore Footer ── */}
      <footer className="bg-background border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ismael Express. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </motion.div>
  );
}

/* ─── App ────────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState<Page>("home");

  return (
    <AnimatePresence mode="wait">
      {page === "home" ? (
        <motion.div
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen bg-background text-foreground"
        >
          <Navbar onExplore={() => setPage("explore")} />
          <main>
            <HeroSection onExplore={() => setPage("explore")} />
            <AboutSection />
            <ServicesSection />
            <WhyUsSection />
            <ContactSection />
          </main>
          <Footer />
        </motion.div>
      ) : (
        <ExploreProductsPage key="explore" onBack={() => setPage("home")} />
      )}
    </AnimatePresence>
  );
}
