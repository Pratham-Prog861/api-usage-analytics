/* eslint-disable no-unused-vars */
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Shield,
  Zap,
  CheckCircle2,
  Github,
  Twitter,
  Linkedin,
  Menu,
  X,
  Globe,
  Lock,
  Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Spotlight } from "@/components/ui/spotlight";

export default function LandingPage() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary/30 overflow-x-hidden">
      {/* Navbar */}
      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/10",
          isScrolled
            ? "bg-black/80 backdrop-blur-md py-3"
            : "bg-transparent py-5 border-transparent"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div
            className="flex items-center gap-2 group cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="p-2 bg-primary rounded-xl group-hover:rotate-12 transition-transform">
              <BarChart3 className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tighter">
              APIlytics
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Features
            </a>
            <a
              href="#testimonials"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Testimonials
            </a>
            <a
              href="#faq"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              FAQ
            </a>
            <Button
              variant="ghost"
              className="text-sm font-medium hover:bg-white/10 hover:text-white"
              onClick={() => navigate("/dashboard")}
            >
              Log in
            </Button>
            <Button
              className="rounded-full px-6"
              onClick={() => navigate("/dashboard")}
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 overflow-hidden"
            >
              <div className="p-6 flex flex-col gap-4">
                <a
                  href="#features"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium"
                >
                  Features
                </a>
                <a
                  href="#testimonials"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium"
                >
                  Testimonials
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium"
                >
                  FAQ
                </a>
                <Separator />
                <Button
                  className="w-full"
                  onClick={() => navigate("/dashboard")}
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex items-center justify-center min-h-[90vh]">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="white"
        />

        {/* Animated Grid Background */}
        <div className="absolute inset-0 z-0 bg-grid-white/[0.02] bg-size-[50px_50px]" />
        <div className="absolute inset-0 z-0 flex items-center justify-center bg-black mask-[radial-gradient(ellipse_at_center,transparent_20%,black)]" />

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Badge
                variant="outline"
                className="px-4 py-1 border-primary/50 bg-primary/10 text-primary mb-4 backdrop-blur-md"
              >
                ✨ V2.0 is now live
              </Badge>
            </motion.div>

            <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter leading-[1.1] bg-clip-text text-transparent bg-linear-to-b from-neutral-50 to-neutral-400">
              Master Your API <br />
              With Precision.
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The ultimate analytics dashboard for modern developers. Track,
              optimize, and scale your API infrastructure with beautiful
              real-time insights.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Button
                size="lg"
                className="h-14 px-10 text-lg rounded-full group shadow-[0_0_40px_-10px_rgba(var(--primary),0.5)] hover:shadow-[0_0_60px_-10px_rgba(var(--primary),0.6)] transition-all duration-300"
                onClick={() => navigate("/dashboard")}
              >
                Start Monitoring Free
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-10 text-lg rounded-full border-white/10 hover:bg-white/5 hover:text-white transition-colors"
              >
                View Demo
              </Button>
            </div>

            {/* Social Proof */}
            <div className="pt-16 flex flex-col items-center gap-6">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                Trusted by developers at
              </p>
              <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="flex items-center gap-2 font-bold text-xl">
                  <Zap className="h-6 w-6" /> TECHFLOW
                </div>
                <div className="flex items-center gap-2 font-bold text-xl">
                  <Shield className="h-6 w-6" /> SECURELY
                </div>
                <div className="flex items-center gap-2 font-bold text-xl">
                  <CheckCircle2 className="h-6 w-6" /> CLOUDLY
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-32 bg-zinc-950 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[60px_60px] mask-[linear-gradient(to_bottom,transparent,black,transparent)]" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            {...fadeInUp}
            className="text-center max-w-3xl mx-auto mb-20 space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white to-white/60">
              Everything you need to scale
            </h2>
            <p className="text-lg text-muted-foreground">
              Powerful tools designed to give you complete visibility into your
              API ecosystem.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Globe}
              title="Real-time Tracking"
              description="Monitor every request as it happens with millisecond precision and zero latency."
              delay={0.1}
            />
            <FeatureCard
              icon={BarChart3}
              title="Deep Analytics"
              description="Visualize trends, identify bottlenecks, and optimize performance with interactive charts."
              delay={0.2}
            />
            <FeatureCard
              icon={Lock}
              title="Advanced Security"
              description="Protect your API with customizable rate limits, API key management, and threat detection."
              delay={0.3}
            />
            <FeatureCard
              icon={Cpu}
              title="System Health"
              description="Keep track of your server resources and uptime with automated health checks."
              delay={0.4}
            />
            <FeatureCard
              icon={Zap}
              title="Fast Integration"
              description="Get up and running in less than 5 minutes with our drop-in SDKs."
              delay={0.5}
            />
            <FeatureCard
              icon={Shield}
              title="Compliance Ready"
              description="SOC2 and GDPR compliant out of the box. Your data is safe with us."
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-32 overflow-hidden bg-black relative"
      >
        <div className="absolute top-0 left-0 w-full h-20 bg-linear-to-b from-black to-transparent z-10" />
        <div className="absolute bottom-0 left-0 w-full h-20 bg-linear-to-t from-black to-transparent z-10" />

        <div className="container mx-auto px-6 mb-16">
          <motion.div
            {...fadeInUp}
            className="text-center max-w-3xl mx-auto space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white to-white/60">
              Loved by developers
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of engineers who rely on APIlytics every day.
            </p>
          </motion.div>
        </div>

        <div className="space-y-8">
          <Marquee direction="left" speed={40}>
            <TestimonialCard
              name="Sarah Chen"
              role="Senior Engineer at Vercel"
              content="APIlytics changed how we monitor our microservices. The real-time dashboard is simply unmatched."
              avatar="SC"
            />
            <TestimonialCard
              name="Marcus Rodriguez"
              role="CTO at FinTech"
              content="The security features alone are worth it. Granular rate limits saved us from multiple DDoS attempts."
              avatar="MR"
            />
            <TestimonialCard
              name="Elena Petrova"
              role="Fullstack Developer"
              content="I've tried every analytics tool out there. APIlytics is the only one that feels like it was built for devs."
              avatar="EP"
            />
            <TestimonialCard
              name="Alex Kim"
              role="DevOps Lead"
              content="Integration was a breeze. We were seeing live data in our staging environment within minutes."
              avatar="AK"
            />
          </Marquee>

          <Marquee direction="right" speed={30}>
            <TestimonialCard
              name="David Smith"
              role="Backend Architect"
              content="The insights we get from the weekly reports have helped us optimize our endpoints significantly."
              avatar="DS"
            />
            <TestimonialCard
              name="Lisa Wang"
              role="Product Manager"
              content="Finally, a tool that makes sense to both developers and business stakeholders. Highly recommended."
              avatar="LW"
            />
            <TestimonialCard
              name="James Wilson"
              role="Security Engineer"
              content="The threat detection capabilities are top-notch. It's like having an extra security team member."
              avatar="JW"
            />
            <TestimonialCard
              name="Nina Patel"
              role="Frontend Dev"
              content="The API response times are so fast, it doesn't add any overhead to our application. Love it!"
              avatar="NP"
            />
          </Marquee>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 bg-zinc-950">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div {...fadeInUp} className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white to-white/60">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about APIlytics.
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem
              value="item-1"
              className="border-b border-white/10 mb-4 bg-white/5 rounded-2xl px-6"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6">
                How do I integrate APIlytics?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                Integration is simple. Just add our lightweight middleware to
                your Express, Fastify, or Go server. It takes less than 5
                minutes to get started.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-2"
              className="border-b border-white/10 mb-4 bg-white/5 rounded-2xl px-6"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6">
                Does it impact my API performance?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                No. Our middleware is designed to be non-blocking and uses
                asynchronous processing to ensure zero impact on your request
                latency.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-3"
              className="border-b border-white/10 mb-4 bg-white/5 rounded-2xl px-6"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6">
                What kind of data do you collect?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                We collect metadata about requests: endpoint, method, status
                code, response time, and client ID. We never store sensitive
                request bodies or headers unless you explicitly configure it.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[40px_40px]" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden bg-linear-to-br from-primary to-purple-600 rounded-[3rem] p-12 md:p-24 text-center text-white shadow-2xl"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)]" />
            <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                Ready to transform your API monitoring?
              </h2>
              <p className="text-xl opacity-90">
                Join 5,000+ developers and start getting insights in minutes. No
                credit card required.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="h-14 px-10 text-lg rounded-full font-bold text-primary hover:bg-white/90"
                  onClick={() => navigate("/dashboard")}
                >
                  Get Started for Free
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-10 text-lg rounded-full border-2 border-white/20 bg-transparent hover:bg-white/10 text-white"
                >
                  Contact Sales
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-white/10 pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-primary rounded-xl">
                  <BarChart3 className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold tracking-tighter text-white">
                  APIlytics
                </span>
              </div>
              <p className="text-muted-foreground max-w-xs">
                The modern standard for API analytics and monitoring. Built by
                developers, for developers.
              </p>
              <div className="flex gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full hover:bg-white/10 hover:text-white"
                >
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full hover:bg-white/10 hover:text-white"
                >
                  <Github className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full hover:bg-white/10 hover:text-white"
                >
                  <Linkedin className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-white">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Integrations
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-white">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-white">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2026 APIlytics Inc. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="relative p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden group hover:border-primary/50 transition-colors"
    >
      {/* Skeleton/Shine Effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] bg-linear-to-r from-transparent via-white/10 to-transparent z-0 pointer-events-none" />

      <div className="relative z-10">
        <div className="p-4 bg-primary/10 rounded-2xl w-fit mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
          <Icon className="h-8 w-8" />
        </div>
        <h3 className="text-2xl font-bold mb-4 text-white">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

function Marquee({ children, direction = "left", speed = 20 }) {
  return (
    <div className="relative flex overflow-hidden group">
      <motion.div
        className="flex gap-8 min-w-full shrink-0 py-4"
        initial={{ x: direction === "left" ? 0 : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : 0 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        {children}
      </motion.div>
      <motion.div
        className="flex gap-8 min-w-full shrink-0 py-4 absolute top-0 left-0"
        initial={{ x: direction === "left" ? "100%" : 0 }}
        animate={{ x: direction === "left" ? 0 : "100%" }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function TestimonialCard({ name, role, content, avatar }) {
  return (
    <div className="w-[350px] p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm space-y-6 flex flex-col justify-between shrink-0 hover:bg-white/10 transition-colors cursor-default">
      <p className="text-lg italic text-muted-foreground">"{content}"</p>
      <div className="flex items-center gap-4">
        <Avatar className="h-12 w-12 border-2 border-primary/20">
          <AvatarFallback className="bg-primary/10 text-primary font-bold">
            {avatar}
          </AvatarFallback>
        </Avatar>
        <div>
          <h4 className="font-bold text-white">{name}</h4>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  );
}

function Badge({ children, className, variant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variant === "outline"
          ? "border text-foreground"
          : "bg-primary text-primary-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}

function Separator() {
  return <div className="h-px w-full bg-border" />;
}
