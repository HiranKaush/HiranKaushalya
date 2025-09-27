import React, { useEffect, useRef } from 'react';
import css from './Skills.module.scss';
import { motion, useInView } from 'framer-motion';

const skills = {
  soft: [
    {
      name: 'Team Collaboration',
      description:
        "While working on the Driver App for Safety Hub Connect, I collaborated with designers and backend developers to align workflows. We held regular syncs, shared progress openly, and kept user experience as the priority.",
      side: 'left',
    },
    {
      name: 'Problem Solving',
      description:
        "In the Taxia Taxi Booking App backend, I troubleshooted complex ride-tracking bugs and payment integration issues. By analyzing API logs and testing edge cases, I kept the system stable and reliable.",
      side: 'left',
    },
    {
      name: 'Communication',
      description:
        "During the Multisensory Learning Tool project, I explained technical constraints clearly to non-technical stakeholders like teachers and parents. This helped ensure features stayed both feasible and child-friendly.",
      side: 'left',
    },
    {
      name: 'Adaptability',
      description:
        "On the Microservices Deployment project, I had to quickly pick up Docker and CI/CD pipelines with GitHub Actions and Jenkins. Adapting to these tools helped us deploy faster and meet deadlines.",
      side: 'left',
    },
  ],
  technical: [
    {
      name: 'Frontend Development',
      description:
        "I’ve built responsive UIs with React and React Native across several projects. For example, in Boarding-Buddy, I created a mobile app for student accommodation, while in Ceylon-Translate, I built a multimodal translation interface. I also integrated 3D models using Three.js and React Three Fiber, bringing interactive visuals to web projects.",
      side: 'right',
    },
    {
      name: 'Backend Development',
      description:
        "Using Node.js, I built scalable APIs for projects like the Taxia backend and Safety Hub Driver App. I also worked with Spring Boot in a Learning Management System to manage course and payment services.",
      side: 'right',
    },
    {
      name: 'Database Management',
      description:
        "I’ve worked with MongoDB, Firebase, SQL, and PostgreSQL across projects. In the Procurement Management System, I designed data models for supplier orders, while in CREDISY, I built MySQL schemas for banking transactions.",
      side: 'right',
    },
    {
      name: 'DevOps & Tools',
      description:
        "In the Microservices Deployment project, I set up CI/CD pipelines with AWS, Docker, and Jenkins. I also used Git, Jira, and ClickUp throughout projects like Oneli Navi2 to keep development structured and on track.",
      side: 'right',
    },
  ],
};



const verticalSlide = (delay, scrollDirection) => ({
  hidden: {
    y: scrollDirection === 'down' ? 100 : -100,
    opacity: 0,
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'tween',
      duration: 0.6,
      delay,
      ease: 'easeOut',
    },
  },
});

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.25 });
  const lastScrollY = useRef(0);
  const [scrollDirection, setScrollDirection] = React.useState('down');

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY.current) {
        setScrollDirection('up');
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.section
      initial="hidden"
      animate={isInView ? 'show' : 'hidden'}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren: 0.2 },
        },
      }}
      viewport={{ once: false, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}
      ref={ref}
    >
      <a className="anchor" id="skills"></a>
      <div className={`innerWidth flexCenter ${css.container}`}>
        {/* Heading */}
        <motion.span
          variants={verticalSlide(0.2, scrollDirection)}
          className="primaryText yPaddings"
        >
          My Skills
        </motion.span>

        <div className={`flex ${css.skillsContainer}`}>
          {/* Soft Skills Column */}
          <div className={css.leftColumn}>
            <motion.h2
              variants={verticalSlide(0.3, scrollDirection)}
              className={css.sectionTitle}
            >
              Soft Skills
            </motion.h2>
            {skills.soft.map((skill, i) => (
              <motion.div
                variants={verticalSlide(0.4 + i * 0.2, scrollDirection)}
                key={`soft-${i}`}
                className={`flexCenter ${css.skillItem}`}
              >
                <div className={css.skillContent}>
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Technical Skills Column */}
          <div className={css.rightColumn}>
            <motion.h2
              variants={verticalSlide(0.3, scrollDirection)}
              className={css.sectionTitle}
            >
              Technical Skills
            </motion.h2>
            {skills.technical.map((skill, i) => (
              <motion.div
                variants={verticalSlide(0.4 + i * 0.2, scrollDirection)}
                key={`technical-${i}`}
                className={`flexCenter ${css.skillItem}`}
              >
                <div className={css.skillContent}>
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;