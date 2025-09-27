import React from 'react';
import css from './Technologies.module.scss';
import { motion } from 'framer-motion';
import { fadeIn, slideIn, staggerChildren } from '../../utils/motion';
import nodeIcon from '../../../public/tech/node.png';
import reactIcon from '../../../public/tech/react.png';
import pythonIcon from '../../../public/tech/python.png';
import javaIcon from '../../../public/tech/java.png';
import springIcon from '../../../public/tech/spring.png';
import dotnetIcon from '../../../public/tech/net.png';
import reactNativeIcon from '../../../public/tech/reactNative.png';
import mongoIcon from '../../../public/tech/mongo.png';
import firebaseIcon from '../../../public/tech/firebase.png';
import sqlIcon from '../../../public/tech/sql.png';
import postgreIcon from '../../../public/tech/postg.png';
import awsIcon from '../../../public/tech/aws.png';
import dockerIcon from '../../../public/tech/docker.png';
import gitIcon from '../../../public/tech/git.png';
import jiraIcon from '../../../public/tech/jira.png';
import clickupIcon from '../../../public/tech/clickup.png';

const technologies = [
  { name: 'Node.js', icon: nodeIcon, side: 'left' },
  { name: 'React', icon: reactIcon, side: 'left' },
  { name: 'Python', icon: pythonIcon, side: 'left' },
  { name: 'Java', icon: javaIcon, side: 'left' },
  { name: 'Spring', icon: springIcon, side: 'left' },
  { name: 'React Native', icon: reactNativeIcon, side: 'left' },
  { name: '.NET', icon: dotnetIcon, side: 'left' },
  { name: 'MongoDB', icon: mongoIcon, side: 'right' },
  { name: 'Firebase', icon: firebaseIcon, side: 'right' },
  { name: 'SQL', icon: sqlIcon, side: 'right' },
  { name: 'PostgreSQL', icon: postgreIcon, side: 'right' },
  { name: 'AWS', icon: awsIcon, side: 'right' },
  { name: 'Docker', icon: dockerIcon, side: 'right' },
  { name: 'Git', icon: gitIcon, side: 'right' },
  { name: 'Jira', icon: jiraIcon, side: 'right' },
  { name: 'ClickUp', icon: clickupIcon, side: 'right' },
];

const Technologies = () => {
  return (
    <motion.section
      variants={staggerChildren}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}
    >
      <a className="anchor" id="technologies"></a>
      <div className={`innerWidth flexCenter ${css.container}`}>
        {/* Heading */}
        <span className="primaryText yPaddings">Technologies I Work With</span>

        <div className={`flex ${css.techContainer}`}>
          {/* Left Column */}
          <div className={css.leftColumn}>
            {technologies
              .filter((tech) => tech.side === 'left')
              .map((tech, i) => (
                <motion.div
                  variants={slideIn('left', 'tween', i * 0.2, 1)}
                  key={`left-${i}`}
                  className={`flexCenter ${css.techItem}`}
                >
                  <img src={tech.icon} alt={tech.name} className={css.techIcon} />
                  <span className={css.techName}>{tech.name}</span>
                </motion.div>
              ))}
          </div>

          {/* Right Column */}
          <div className={css.rightColumn}>
            {technologies
              .filter((tech) => tech.side === 'right')
              .map((tech, i) => (
                <motion.div
                  variants={slideIn('right', 'tween', i * 0.2, 1)}
                  key={`right-${i}`}
                  className={`flexCenter ${css.techItem}`}
                >
                  <img src={tech.icon} alt={tech.name} className={css.techIcon} />
                  <span className={css.techName}>{tech.name}</span>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Technologies;