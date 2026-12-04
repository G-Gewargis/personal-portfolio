"use client";

import { motion } from 'framer-motion';
import { fadeIn, slideUp } from '@/utils/animation';
import Image from 'next/image';

export default function ExperienceSection() {
  return (
    <motion.section
      className="w-full max-w-4xl mx-auto mb-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeIn}
      id="experience"
    >
      <motion.h2
        className="text-2xl md:text-3xl font-bold mb-8 text-center"
        variants={slideUp}
      >
        My <span className="text-gradient">Experience</span>
      </motion.h2>


      <div className="space-y-8">
        <ExperienceCard
          logo="/logos/oracle.svg"
          logoBg="bg-white"
          company="Oracle"
          subtitle="Oracle Cloud Infrastructure (OCI)"
          location="Nashville, TN"
          roles={[
            {
              title: "Software Engineering Intern, Cloud Safety Team",
              date: "May 2026 – Aug 2026",
              description:
                `• Built a Django feature that turns an internal hazard tracker's weekly reports into Slack Block Kit messages for executives, with payload validation, three checks before any live post, and 86 unit tests
• Reproduced a deployment-system bug that could leave two copies of an application running after a deploy, and wrote the after-action report that proposed a fix and automatic detection
• Owned triage of 13 infrastructure hazards across 10+ OCI service teams, and got each hazard a named owner and evidence that its fix worked
• Prototyped a pipeline that scraped, de-identified, and classified 1M+ public Oracle Forums posts by harm type and severity, to find problems that customers never filed support tickets about`
            }
          ]}
          links={["https://www.oracle.com/cloud/"]}
        />

        <ExperienceCard
          logo="/logos/habitat-financial.jpeg"
          company="Habitat Financial"
          location="St. Louis, MO"
          roles={[
            {
              title: "Software Engineer",
              date: "Jul 2025 – Present",
              description:
                `• Lead development of JukeHouse.FM, a Django and PostgreSQL publishing platform that registers songwriters' catalogs with collection societies automatically, used by 29 people across 23 teams
• Registered JukeHouse as a publisher with ASCAP, BMI, and The MLC, built the generator and validator for their CWR 2.1 and 3.0 registration files, and used them to register 115 works for 7 customer teams
• Built LLM extraction that reads contract start dates, end dates, and territories to set up deals on Habitat's royalty platform for 140+ client teams and 6,000+ users
• Build payee payouts on the Trolley payments API and an OCR pilot that reads revenue from PDF royalty statements`
            },
            {
              title: "Software Development Intern",
              date: "May 2025 – Aug 2025",
              description:
                `• Built full-stack Django, PostgreSQL, and HTMX pages for album and artist management, revenue tracking, and financial reporting across 290K+ tracks
• Developed royalty pipelines that normalize territories, stores, and currencies in raw CSV sales reports, then apply deal terms, splits, and tax to produce 5,000+ artist earnings statements to date`
            }
          ]}
          links={["https://www.habitat.financial/", "https://jukehouse.fm"]}
        />
      </div>

    </motion.section>
  );
}

function ExperienceCard({ logo, company, subtitle, location, roles, links, logoBg = "bg-accent" }) {
  return (
    <motion.div
      className="p-6 bg-card-bg rounded-xl border border-border-color"
      variants={slideUp}
      whileHover={{ y: -8, boxShadow: "0 10px 25px rgba(139, 92, 246, 0.2)", borderColor: "rgba(139, 92, 246, 0.5)" }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-20 h-20 shrink-0 flex items-center justify-center text-background ${logoBg}`}>
          <Image
            src={logo}
            alt={company}
            width={70}
            height={70}
            className="object-contain"
          />
        </div>
        <div>
          <h3 className="text-xl font-bold">{company}</h3>
          {subtitle && <p className="text-text-secondary">{subtitle}</p>}
          {location && <p className="text-text-secondary">{location}</p>}
        </div>
      </div>

      <div className="space-y-4 mb-4">
        {roles.map((role, index) => (
          <div key={index}>
            <h4 className="font-bold">{role.title}</h4>
            <p className="text-text-secondary mb-2">{role.date}</p>
            <p className="text-text-secondary whitespace-pre-line">{role.description}</p>
          </div>
        ))}
      </div>

      {links && links.length > 0 && (
        <div className="flex flex-wrap gap-4">
          {links.map((href) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {new URL(href).hostname.replace(/^www\./, '')}
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}
