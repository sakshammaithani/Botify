'use client';

import { useEffect, useRef, Suspense, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Code,
  MessageSquare,
  Zap,
  Terminal,
  Users,
  BarChart,
  Server,
  Shield,
  Plus,
  Minus,
  Loader2,
} from 'lucide-react';

// Lazy load heavy components
const LazyBotDemo = dynamic(() => import('@/components/BotDemo'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-64 flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
    </div>
  ),
});

// Intersection Observer hook for scroll animations
const useScrollAnimation = (
  ref: React.RefObject<HTMLElement | null>,
  threshold = 0.1
) => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '-50px 0px' }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [ref, threshold]);

  return isInView;
};

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();

  const toggleFaq = (index: number) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  const faqs = [
    {
      question: 'How long does it take to set up a bot?',
      answer:
        'You can have your first bot up and running in under 10 minutes with our no-code builder. No technical skills required!',
    },
    {
      question: 'Can I use my own AI models?',
      answer:
        'Yes, we support custom AI model integration. You can bring your own models or use our pre-trained ones.',
    },
    {
      question: 'What platforms can I deploy my bot to?',
      answer:
        'Deploy to websites, WhatsApp, Facebook Messenger, Slack, Discord, and more from a single dashboard.',
    },
    {
      question: 'Is there a free tier?',
      answer:
        'Yes! Our free tier includes basic features and limited messages. Upgrade anytime for more advanced capabilities.',
    },
    {
      question: 'How is my data secured?',
      answer:
        'We use enterprise-grade security including encryption at rest and in transit, with compliance for GDPR and CCPA.',
    },
  ];

  const premiumFeatures = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'Advanced NLP',
      description:
        'State-of-the-art natural language understanding for human-like conversations.',
    },
    {
      icon: <Terminal className="w-6 h-6" />,
      title: 'API Access',
      description: 'Full REST API and webhook support for custom integrations.',
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: 'Dedicated Infrastructure',
      description:
        'Isolated infrastructure for high-traffic bots with 99.99% uptime SLA.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Team Collaboration',
      description: 'Unlimited team members with role-based access control.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Enterprise Security',
      description: 'SSO, audit logs, and compliance certifications.',
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      title: 'Advanced Analytics',
      description:
        'Custom reports and analytics dashboard with export capabilities.',
    },
  ];

  const features = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'Intelligent Conversations',
      description:
        'Create AI-powered chatbots that understand and respond naturally to user queries.',
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: 'No-Code Builder',
      description:
        'Build complex conversation flows with our intuitive visual editor.',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Multi-Platform',
      description:
        'Deploy your chatbot on websites, WhatsApp, Slack, and more.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Enterprise Security',
      description:
        "Enterprise-grade security and compliance for your peace of mind.",
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      title: 'Analytics Dashboard',
      description:
        "Gain insights into your bot's performance and user interactions.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Team Collaboration',
      description: 'Collaborate with your team to build better bots, together.',
    },
  ];

  const steps = [
    {
      number: '1',
      title: 'Create a Bot',
      description:
        'Sign up and create your first bot in minutes with our intuitive interface.',
    },
    {
      number: '2',
      title: 'Train & Customize',
      description:
        'Train your bot with your knowledge base and customize its personality.',
    },
    {
      number: '3',
      title: 'Deploy & Scale',
      description:
        'Deploy your bot to your preferred channels and scale effortlessly.',
    },
  ];

  // Refs for scroll animations
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);

  // Scroll progress for parallax effects (kept if you use later)
  useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Check if sections are in view
  const isHeroInView = useScrollAnimation(heroRef);
  const isFeaturesInView = useScrollAnimation(featuresRef);
  const isHowItWorksInView = useScrollAnimation(howItWorksRef);
  const isFaqInView = useScrollAnimation(faqRef);

  // Parallax effect for hero section (kept if you use later)
  useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 overflow-x-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
        style={{ opacity: 0.1 }}
      >
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute top-1/2 -right-20 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />
      </motion.div>

      {/* Hero Section */}
      <motion.header
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 text-white overflow-hidden"
        style={{
          opacity: isHeroInView ? 1 : 0,
          y: isHeroInView ? 0 : 20,
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
        }}
      >
        {/* Animated Grid Overlay (FIX: pointer-events-none) */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* FIX: ensure content sits above overlays */}
        <div className="container mx-auto px-6 py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-6">
              <span className="text-sm font-medium">🚀 Now with AI Superpowers</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Build Smarter Chatbots,
              <br />
              <span className="text-yellow-300">Faster Than Ever</span>
            </h1>

            <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
              Create AI-powered chatbots for your business with our no-code platform. No technical skills required.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* FIX: use Next Link (better), also avoids weird full reload issues */}
              <Link
                href="/signup"
                className="bg-white text-indigo-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center gap-2"
              >
                Get Started Free <ArrowRight className="w-5 h-5" />
              </Link>

              <a
                href="#demo"
                className="bg-transparent border-2 border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                Watch Demo
              </a>
            </div>

            <motion.div
              className="mt-10 flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div className="relative w-full max-w-4xl h-96 rounded-2xl overflow-hidden">
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center bg-indigo-500/10">
                      <Loader2 className="w-8 h-8 animate-spin text-white" />
                    </div>
                  }
                >
                  <LazyBotDemo />
                </Suspense>

                {/* Animated floating elements (FIX: pointer-events-none) */}
                <motion.div
                  className="absolute -top-20 -left-20 w-40 h-40 bg-white/10 rounded-full mix-blend-overlay pointer-events-none"
                  animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute bottom-10 -right-10 w-32 h-32 bg-purple-400/20 rounded-full mix-blend-overlay pointer-events-none"
                  animate={{ y: [0, 20, 0], scale: [1, 0.9, 1] }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Logos Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <p className="text-center text-gray-500 dark:text-gray-400 mb-8">
            TRUSTED BY INNOVATIVE TEAMS WORLDWIDE
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-60">
            {['Microsoft', 'Shopify', 'Notion', 'Slack', 'Zoom'].map((company) => (
              <div key={company} className="text-2xl font-bold text-white">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="relative py-20 overflow-hidden" id="premium">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50 to-white -z-10 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
              Premium Features
            </span>
            <h2 className="text-4xl font-bold mb-6">Enterprise-Grade Capabilities</h2>
            <p className="text-gray-600 text-lg">
              Everything you need to build, deploy, and scale sophisticated conversational AI applications.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {premiumFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        ref={featuresRef}
        className="py-20 relative"
        id="features"
        style={{
          opacity: isFeaturesInView ? 1 : 0,
          transform: isFeaturesInView ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-indigo-50 -z-10 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-6">Everything You Need to Build Amazing Bots</h2>
            <p className="text-gray-600 text-lg">
              Our platform provides all the tools you need to create, train, and deploy AI chatbots that deliver real business value.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        ref={howItWorksRef}
        className="py-20 relative overflow-hidden"
        style={{
          opacity: isHowItWorksInView ? 1 : 0,
          transform: isHowItWorksInView ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
          transitionDelay: '0.2s',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50 to-white -z-10 pointer-events-none">
          {/* FIX: pointer-events-none for the svg overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4wNSIgZmlsbC1ydWxlPSJub256ZXJvIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6bTAtMjJjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6bS0yMiAwYy0yLjIwOSAwLTQgMS43OTEtNCA0czEuNzkxIDQgNCA0IDQtMS43OTEgNC00LTEuNzkxLTQtNC00em0yMiA0NGMtMi4yMDkgMC00IDEuNzkxLTQgNHMxLjc5MSA0IDQgNCA0LTEuNzkxIDQtNC0xLjc5MS00LTQtNHptLTIyIDBjLTIuMDg1IDAtMy44MTYgMS4zNzMtNC4zNzIgMy4yMzJDMTAuMTk4IDUwLjQ4IDguNSA1Mi45NTkgOC41IDU2aDNjMC0yLjQ4NSAyLjAxNS00LjUgNC41LTQuNXM0LjUgMi4wMTUgNC41IDQuNWgxMGMwLTIuNDg1IDIuMDE1LTQuNSA0LjUtNC41czQuNSAyLjAxNSA0LjUgNC41aDNjMC0zLjA0MS0xLjY5OC01LjUyLTQuMTI4LTYuNzY4QTM4LjU4NiA0NC4zODUgMCAwIDAgMzYgNTZ6Ii8+PC9nPjwvZz48L3N2Zz4=')]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-6">How It Works</h2>
            <p className="text-gray-600 text-lg">
              Get started in minutes with our simple three-step process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-2 top-0 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg -ml-4">
                  {step.number}
                </div>
                <div className="bg-white p-8 pt-12 rounded-xl border border-gray-100 shadow-sm h-full">
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        ref={faqRef}
        className="py-20 bg-white dark:bg-gray-900"
        id="faq"
        style={{
          opacity: isFaqInView ? 1 : 0,
          transform: isFaqInView ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
          transitionDelay: '0.3s',
        }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-gray-600 text-lg">
              Everything you need to know about Botify. Can't find the answer you're looking for? Contact our support team.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <button
                  type="button"
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="text-lg font-medium">{faq.question}</span>
                  {activeFaq === index ? (
                    <Minus className="w-5 h-5 text-gray-500" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-500" />
                  )}
                </button>

                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 text-gray-600">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        className="relative py-32 bg-gradient-to-r from-indigo-600 to-purple-600 text-white overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* FIX: pointer-events-none on overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, white 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* FIX: ensure content above overlay */}
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Join thousands of businesses building better customer experiences with AI-powered chatbots.
          </p>

          <Link
            href="/login"
            className="inline-flex items-center justify-center bg-white text-indigo-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            Start Building Free <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        className="py-16 bg-white dark:bg-gray-900"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '10K+', label: 'Active Bots' },
              { number: '50M+', label: 'Daily Messages' },
              { number: '98%', label: 'Uptime' },
              { number: '24/7', label: 'Support' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6"
              >
                <div className="text-4xl font-bold text-indigo-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="bg-gray-900 text-gray-400 py-12 relative"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-6">
                <Bot className="w-8 h-8 text-white mr-2" />
                <span className="text-xl font-bold text-white">Botify</span>
              </div>
              <p className="mb-6">The most powerful AI chatbot platform for modern businesses.</p>
              <div className="flex space-x-4">
                {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
                  <a key={social} href="#" className="hover:text-white transition-colors">
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {['Product', 'Resources', 'Company', 'Legal'].map((section) => (
              <div key={section}>
                <h3 className="text-white font-semibold mb-4">{section}</h3>
                <ul className="space-y-2">
                  {Array(4)
                    .fill(0)
                    .map((_, i) => (
                      <li key={i}>
                        <a href="#" className="hover:text-white transition-colors">
                          {section} {i + 1}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-gray-500">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p>© {new Date().getFullYear()} Botify. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
