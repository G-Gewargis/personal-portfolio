"use client";

import { motion } from 'framer-motion';
import { fadeIn, slideUp, staggerContainer } from '@/utils/animation';
import Image from 'next/image';

export default function ProjectsSection() {
  return (
    <motion.section
      className="w-full max-w-4xl mx-auto mb-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeIn}
      id="projects"
    >
      <motion.h2
        className="text-2xl md:text-3xl font-bold mb-8 text-center"
        variants={slideUp}
      >
        Featured <span className="text-gradient">Projects</span>
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        variants={staggerContainer}
      >

        <ProjectCard
          title="Recall"
          description="A semantic search engine for lecture-note PDFs, built with a team for a course project. I led the backend and web UI: FastAPI, MiniLM embeddings, Qdrant, a Kafka indexing worker, and a React viewer that opens each result at its source. On a 120-question benchmark of my own notes, it found the answer in the top 5 for 67% of plain-language questions, versus 43% for keyword search."
          tags={["Python", "FastAPI", "React", "Kafka", "Qdrant", "Docker"]}
          githubLink={"https://github.com/dgonzo14/recall-ctrlfound"}
          imageUrl={"/projects/recall.png"}
        />

        <ProjectCard
          title="Trellofy"
          description="A full-stack Kanban board app with JWT-authenticated multi-user boards and per-board access control. Drag-and-drop reordering uses a position-indexed MongoDB schema that shifts every affected card in one atomic update, so board order stays consistent when two people edit at once. It ran on AWS EC2 with MongoDB Atlas until the free tier ran out."
          tags={["React", "Vite", "Express.js", "MongoDB", "AWS EC2"]}
          githubLink={"https://github.com/G-Gewargis/Trellofy"}
          imageUrl={"/projects/Trellofy.png"}
        />

        <ProjectCard
          title="MovieFinder"
          description="A movie search app built with React on the TMDb API, with the focus on a polished, detailed UI. Deployed on GitHub Pages."
          tags={["React", "TMDb API", "Frontend Design"]}
          githubLink={"https://github.com/G-Gewargis/MovieFinder"}
          liveLink={"https://g-gewargis.github.io/MovieFinder/"}
          imageUrl={"/projects/MovieFinder.png"}
        />

        <ProjectCard
          title="Multi-Room Chat Server"
          description="A real-time multi-room chat server with password-protected rooms, kick and ban moderation by the room creator, and automatic ownership transfer when the creator disconnects. It also has private messages, live reactions, and XSS input sanitization. It ran on AWS EC2 under PM2 until the free tier ran out."
          tags={["Node.js", "Socket.io", "AWS EC2"]}
          githubLink={"https://github.com/G-Gewargis/Chat-App"}
          imageUrl={"/projects/Chat-App.png"}
        />
        <ProjectCard
          title="NutriScan"
          description="A Streamlit app that estimates the nutrition in a photo of food. It uses the Foodvisor and OpenAI APIs to suggest recipes and calculate daily calorie intake."
          tags={["Python", "Streamlit", "OpenAI API", "Foodvisor API"]}
          githubLink="https://github.com/G-Gewargis/NutriScan"
          imageUrl={"/projects/nutriscan.jpeg"}
        />

        <ProjectCard
          title="ML Recidivism Predictor"
          description="A machine learning model, designed with fairness in mind, that predicts recidivism with 80% accuracy from Florida county jail data. Built on an 11,000-row dataset with Pandas, NumPy, and Scikit-learn neural networks."
          tags={["Python", "Pandas", "Scikit-learn", "NumPy"]}
          imageUrl={"/projects/recidivism.png"}
        />
      </motion.div>
    </motion.section>
  );
}

function ProjectCard({ title, description, tags, imageUrl, liveLink, githubLink }) {
  return (
    <motion.div
      className="group rounded-xl overflow-hidden border border-border-color hover:border-accent/50 bg-card-bg flex flex-col"
      whileHover={{ y: -8, boxShadow: "0 10px 25px rgba(139, 92, 246, 0.2)", borderColor: "rgba(139, 92, 246, 0.5)" }}
      whileTap={{ scale: 0.98 }}
      variants={slideUp}
    >
      <div className="relative h-48">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={`${title} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-contain translate-y-3 transition-transform duration-300 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-text-secondary mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <motion.span
              key={index}
              className="px-3 py-1 text-sm bg-background border border-border-color rounded-full"
              whileHover={{ scale: 1.1, backgroundColor: "rgba(139, 92, 246, 0.2)" }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 mt-auto">
          {liveLink && (
            <motion.a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm bg-accent rounded-md hover:bg-accent-light text-white"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              View Live
            </motion.a>
          )}
          {githubLink && (
            <motion.a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm bg-card-bg border border-border-color rounded-md hover:border-accent"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              View Code
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
}