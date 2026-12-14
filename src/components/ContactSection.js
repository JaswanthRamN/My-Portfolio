'use client';

import { tc } from '@/utils/themeColor';
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { PERSONAL_INFO } from '@/utils/constants';
import { FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import { AnimatedSection, AnimatedItem } from './AnimatedSection';

const contactItems = [
  {
    icon: FaEnvelope,
    label: 'Email',
    color: '#14b8a6',
    isLink: true,
    getHref: (info) => `mailto:${info.email}`,
    getValue: (info) => info.email,
  },
  {
    icon: FaMapMarkerAlt,
    label: 'Location',
    color: '#14b8a6',
    isLink: false,
    getValue: (info) => info.location,
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    color: '#f59e0b',
    isLink: true,
    getHref: (info) => info.linkedin,
    getValue: () => 'Jaswanth Ram Nagabhyrava',
    external: true,
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    color: '#f59e0b',
    isLink: true,
    getHref: (info) => info.github,
    getValue: () => 'JaswanthRamN',
    external: true,
  },
];

function ContactCard({ item, index }) {
  const { icon: Icon, label, color, isLink, getHref, getValue, external } = item;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const content = (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="contact-card group"
    >
      <div className="flex items-center gap-5">
        <div
          className="w-13 h-13 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110"
          style={{
            width: '52px',
            height: '52px',
            background: `${color}0a`,
            border: `1px solid ${color}18`,
            boxShadow: `0 0 0 0 ${color}00`,
          }}
        >
          <Icon className="w-5 h-5 transition-all duration-300" style={{ color: tc(color) }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[11px] font-bold text-gray-600 uppercase tracking-[0.2em] mb-1">{label}</div>
          <div className="text-white font-medium text-sm break-words group-hover:text-cyan-300 transition-colors duration-300">
            {getValue(PERSONAL_INFO)}
          </div>
        </div>
        {isLink && (
          <FaArrowRight className="w-3.5 h-3.5 text-gray-700 group-hover:text-cyan-400 group-hover:translate-x-1.5 transition-all duration-300 flex-shrink-0" />
        )}
      </div>

      {/* Hover gradient overlay */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `linear-gradient(135deg, ${color}06, transparent 60%)` }}
      />
    </motion.div>
  );

  return isLink ? (
    <a
      href={getHref(PERSONAL_INFO)}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
}

const ROLES = ['Data Analyst', 'Business Intelligence Analyst', 'Analytics Engineer', 'Supply Chain Analyst', 'Operations Analyst'];

const TOPICS = [
  {
    key: 'hiring',
    label: "I'm hiring",
    subject: 'Data Analyst role',
    body: 'Hi Jaswanth,\n\nI came across your portfolio and would like to talk about a role.\n\nCompany: \nRole: \nBest time to talk: \n',
  },
  {
    key: 'project',
    label: 'Project idea',
    subject: 'A data project idea',
    body: 'Hi Jaswanth,\n\nI have a data project in mind.\n\nWhat we need to decide: \nData we have: \n',
  },
  { key: 'hello', label: 'Just saying hi', subject: 'Hello from your portfolio', body: 'Hi Jaswanth,\n\n' },
];

export default function ContactSection() {
  const [topic, setTopic] = useState(null);
  const t = TOPICS.find((x) => x.key === topic);
  const href = t
    ? `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}`
    : `mailto:${PERSONAL_INFO.email}`;
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />

      {/* Aurora background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-[20%] left-[10%] w-[600px] h-[600px] rounded-full orb orb-cyan [--a:0.068]"
          animate={{
            x: [0, 60, -30, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full orb orb-sky [--a:0.068]"
          animate={{
            x: [0, -50, 40, 0],
            y: [0, 30, -50, 0],
            scale: [1, 0.95, 1.1, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-[50%] left-[50%] w-[400px] h-[400px] rounded-full orb orb-amber [--a:0.034]"
          animate={{
            x: [0, 40, -40, 0],
            y: [0, -30, 20, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl">
          {/* Section Header */}
          <AnimatedSection className="mb-16">
            <AnimatedItem>
              <span className="section-label">Connect</span>
            </AnimatedItem>
            <AnimatedItem>
              <h2 className="section-title">
                Get in touch
              </h2>
            </AnimatedItem>
            <AnimatedItem>
              <p className="section-subtitle">
                I'm looking for Data Analyst roles. Email is the quickest way to reach me.
              </p>
            </AnimatedItem>
          </AnimatedSection>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
            {contactItems.map((item, index) => (
              <ContactCard key={item.label} item={item} index={index} />
            ))}
          </div>

          {/* Roles */}
          <div className="cell mb-10">
            <p className="cell-prompt font-mono text-xs text-gray-500">Roles I'm open to</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {ROLES.map((r) => (
                <li key={r} className="tag">{r}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-400 max-w-[60ch]">
              Based in Baltimore, MD. Strongest in sales, operations and supply chain analytics, and in connecting CRM and ERP data.
            </p>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div role="group" aria-label="What is your email about?" className="flex flex-wrap gap-2 mb-6">
              {TOPICS.map((x) => (
                <button
                  key={x.key}
                  type="button"
                  aria-pressed={topic === x.key}
                  onClick={() => setTopic(topic === x.key ? null : x.key)}
                  className={`px-4 py-2 rounded-[4px] text-sm font-medium border transition-colors ${
                    topic === x.key
                      ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-300'
                      : 'border-dark-700/50 text-gray-400 hover:text-white hover:border-cyan-500/30'
                  }`}
                >
                  {x.label}
                </button>
              ))}
            </div>
            <motion.a
              href={href}
              className="btn-primary"
            >
              <FaEnvelope className="w-5 h-5" />
              <span>Send me an email</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
