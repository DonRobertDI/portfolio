import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Brain, ClipboardCheck, Database } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard.jsx';
import { Reveal, reveal, stagger } from '@/components/PageTransition.jsx';

const featuredProjects = [
  {
    "title": "Library Operations Training",
    "description": "Illustrated SOPs and a training website I created while supporting e-commerce operations, helping teammates follow the ad research and creative production workflow.",
    "liveUrl": "https://library-operations-training.vercel.app/",
    "actionLabel": "View Training Site",
    "technologies": [
        "SOP Writing",
        "Process Documentation",
        "Team Training",
        "Quality Checks"
    ],
    "features": [
        "Step-by-step workflow instructions with screenshots",
        "Product and competitor ad research",
        "Localization and quality review checkpoints",
        "A reference site for onboarding and recurring tasks"
    ]
},
  {
    title: 'AdFlow Studio — AI Campaign Automation',
    description: 'An end-to-end AI campaign production system that turns a submitted business brief into AI-generated advertising content, routes it through secure internal review, and produces a final branded campaign package.',
    liveUrl: 'https://adflow-studio.pages.dev',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'n8n', 'PostgreSQL', 'Docker', 'Cloudflare Pages', 'Cloudflare Tunnel', 'Gotenberg', 'Gmail', 'Google Drive', 'GitHub'],
    features: ['Website campaign intake with validation and PostgreSQL storage', 'AI-generated angles, hooks, ad copy, image directions, and video concepts', 'Secure internal approval, revision, and rejection workflow', 'Automated PDF generation, campaign workspace, and delivery tracking']
  }
];

const disciplines = [
  { icon: ClipboardCheck, number: '01', title: 'Virtual Assistance', description: 'E-commerce operations, lead records, organized files, and clear team updates' },
  { icon: Database, number: '02', title: 'Data and Quality Review', description: 'Source comparison, accurate product information, annotation review, and consistent documentation' },
  { icon: Brain, number: '03', title: 'Systems and Automation', description: 'Illustrated SOPs, training resources, website updates, and practical workflow automation' }
];

function PremiumHomePage() {
  return (
    <>
      <Helmet>
        <title>Don Robert Dimasayao | Virtual Assistant and Operations Support</title>
        <meta name="description" content="Virtual assistant with experience in e-commerce operations, real estate lead management, data verification, SOP writing, and workflow automation." />
      </Helmet>

      <div className="home-page">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orb hero-orb--one" aria-hidden="true" />
          <div className="hero-orb hero-orb--two" aria-hidden="true" />
          <div className="hero-noise" aria-hidden="true" />

          <div className="section-shell hero-layout">
            <motion.div className="hero-copy" variants={stagger} initial="hidden" animate="visible">
              <motion.div className="hero-status" variants={reveal}>
                <span aria-hidden="true" />
                Open to virtual assistant opportunities
              </motion.div>
              <motion.p className="hero-kicker" variants={reveal}>HELLO, I&apos;M</motion.p>
              <motion.h1 id="hero-title" variants={reveal}>
                Don Robert
                <span>Dimasayao<span className="text-primary">.</span></span>
              </motion.h1>

              <motion.div className="hero-intro" variants={reveal}>
                <p className="hero-role">Virtual Assistant<br />Operations &amp; Data Support</p>
                <div>
                  <p>I support remote teams with accurate records, e-commerce tasks, seller follow-ups, and clear documentation. My technical background helps me learn systems quickly and improve recurring workflows.</p>
                  <div className="hero-actions">
                    <Link to="/experience" className="button-primary">View experience <ArrowRight aria-hidden="true" /></Link>
                    <Link to="/contact" className="button-secondary">Contact me</Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <div className="hero-side" aria-hidden="true">
              <span className="hero-side__line" />
              <p>SCROLL TO EXPLORE</p>
              <ArrowDown />
            </div>

            <div className="hero-footnote">
              <span>PHILIPPINES / PHT</span>
              <span>VIRTUAL ASSISTANCE / OPERATIONS / DATA</span>
            </div>
          </div>
        </section>

        <section className="about-section section-pad">
          <div className="section-shell">
            <Reveal className="section-heading section-heading--split">
              <div>
                <p className="eyebrow">01 / ABOUT</p>
                <h2>Organized work.<br /><span>Careful follow-through.</span></h2>
              </div>
              <p>I am a Cum Laude Computer Science graduate with experience in virtual assistance, e-commerce support, and AI content evaluation. I currently support real estate seller outreach through Smarter Contact and Slack, keeping lead information organized and coordinating approved replies.</p>
            </Reveal>

            <Reveal className="about-statement">
              <span className="about-statement__index">/ APPROACH</span>
              <p>I check information against its source, follow established procedures, and raise unclear cases with the right context. My work includes <strong>product uploads, competitor research, localization QA, lead tags and notes, and illustrated SOPs.</strong> I also build automation projects and update websites to support practical business workflows.</p>
            </Reveal>

            <div className="discipline-grid">
              {disciplines.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article key={item.title} className="discipline-card" initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65, delay: index * 0.1 }}>
                    <div><span>{item.number}</span><Icon aria-hidden="true" /></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="work-section section-pad">
          <div className="section-shell">
            <Reveal className="section-heading section-heading--inline">
              <div><p className="eyebrow">02 / FEATURED PROJECTS</p><h2>Selected <span>work.</span></h2></div>
              <Link to="/projects" className="text-link">View all projects <ArrowRight aria-hidden="true" /></Link>
            </Reveal>

            <div className="project-grid project-grid--featured">
              {featuredProjects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default PremiumHomePage;
