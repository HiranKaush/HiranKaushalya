import React from "react";
import { motion } from "framer-motion";
import css from "./Portfolio.module.scss";
import { fadeIn, staggerChildren, textVariant } from "../../utils/motion";

const projects = [
  {
    title: "Taxia – Taxi Booking App Backend",
    desc: "Built the backend for a taxi booking app with Node.js, adding payment gateways and real-time ride tracking. Also designed a secure POS system backend to handle transactions safely.",
    image: "./showCase5.png",
  },
  {
    title: "Driver App – Safety Hub Connect (Canada)",
    desc: "Worked on a driver management app using React.js, Node.js, and AWS services. I implemented workflows for drivers, vehicles, and companies, added auto-email systems, and designed questionnaires for scoring.",
    image: "./showCase2.png",
  },
  {
    title: "Multisensory Learning Tool",
    desc: "Created an interactive math tool for children with Down Syndrome. Used MediaPipe + OpenCV for finger detection, and built a kid-friendly 3D interface with Three.js to make learning more engaging.",
    image: "/showCase4.png",
  },
  {
    title: "Ceylon-Translate – Multimodal Translator",
    desc: "Developed a Sinhala↔English translator that works with text, voice, images, and PDFs. Built with React.js and Node.js, using OCR and Google APIs for real-time translations.",
    image: "./showCase1.png",
  },
  {
    title: "Learning Management System",
    desc: "Built a microservices-based LMS with payment integration via Stripe. Managed deployments with Docker and Kubernetes for scalability.",
    image: "./showCase7.png",
  },
  {
    title: "NASA Data Integration",
    desc: "Pulled real-time space data from NASA APIs and displayed it in a React.js dashboard for exploration and visualization.",
    image: "./showCase6.png",
  },
  {
    title: "3D Web Projects",
    desc: "Experimented with Three.js and React.js to create interactive 3D projects, including an iPhone animation and an ocean-themed landing page.",
    image: "./showCase8.png",
  },
  {
    title: "Oneli Navi2 – Japanese Shop Management App",
    desc: "Migrated an existing shop management app from Vue.js to Next.js + TypeScript. Improved performance and added new features for Japanese store operations.",
    image: "./showCase9.png",
  },
  {
    title: "AI Chatbot",
    desc: "Built a chatbot powered by Google Gemini API that can handle real-time conversations and give smart responses.",
    image: "./showCase10.png",
  },
  {
    title: "Microservices Deployment",
    desc: "Set up CI/CD pipelines with GitHub Actions and Jenkins, using Docker and AWS to deploy microservices quickly and reliably.",
    image: "./showCase11.png",
  },
  {
    title: "Golden-Lands",
    desc: "Developed a property platform for buying and selling land using HTML, CSS, JS, PHP, and MySQL, focusing on user-friendly forms and listings.",
    image: "./showCase12.png",
  },
  {
    title: "CREDISY",
    desc: "Built an online banking system with Java and MySQL, including account management and transaction features.",
    image: "./showCase14.png",
  },
  {
    title: "Employee Management System",
    desc: "Developed an HR management tool with React.js, Node.js, and MongoDB to handle employee records and workflows more efficiently.",
    image: "./showCase13.png",
  },
  {
    title: "Boarding-Buddy",
    desc: "Designed a mobile app with React Native, Node.js, and Firebase to help students find and manage accommodation easily.",
    image: "./showCase15.png",
  },
  {
    title: "Procurement Management System",
    desc: "Created a procurement solution for web and mobile using React.js, Node.js, and MongoDB, making supply chain and purchase management simpler.",
    image: "./showCase16.png",
  },
];


const Portfolio = () => {
  return (
    <motion.section
      variants={staggerChildren}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}
    >
      <a className="anchor" id="portfolio"></a>

      <div className={`innerWidth flexCenter ${css.container}`}>
        <motion.div
          variants={textVariant(0.4)}
          className={`flexCenter ${css.heading}`}
        >
          <div>
            <span className="primaryText">My Main Works</span>
            <p style={{ marginTop: "10px" }}>
              Perfect solution for digital experience
            </p>
          </div>

        </motion.div>

        <div className={css.projectsGrid}>
          {projects.map((p, i) => (
            <motion.div
              key={i}
              variants={fadeIn("up", "tween", i * 0.1, 0.6)}
              className={css.projectCard}
            >
              <motion.img
                variants={fadeIn("up", "tween", i * 0.1 + 0.2, 0.6)}
                src={p.image}
                alt={p.title}
                className={css.projectImage}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/400x300?text=Image+Not+Found";
                }}
              />
              <h3 className={css.projectTitle}>{p.title}</h3>
              <p className={css.projectDesc}>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Portfolio;