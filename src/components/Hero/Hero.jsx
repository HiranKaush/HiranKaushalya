import React from "react";
import { fadeIn, slideIn, staggerContainer } from "../../utils/motion";
import css from "./Hero.module.scss";
import { motion } from "framer-motion";
import myImg from "../../../public/bgno.png"
import SLIITLOGO from "../../assets/SLIIT.png"

const Hero = () => {
  return (
    <section className={`paddings ${css.wrapper}`}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.25 }}
        className={`innerWidth ${css.container}`}
      >
        <div className={css.upperElements}>
          <motion.span className="primaryText" variants={fadeIn("right", "tween", 0.2, 1)}>
            Hey There,
            <br />
            I'm Hiran Kaushalya.
          </motion.span>
<motion.span
  className="secondaryText"
  variants={fadeIn("left", "tween", 0.4, 1)}
>
  Passionate Software Engineer,
  <br />
  building innovative and scalable solutions.
</motion.span>

        </div>

<motion.div
  variants={fadeIn("up", "tween", 0.3, 1)}
  className={css.person}
>
  <motion.img
    variants={slideIn("up", "tween", 0.5, 1.3)}
    src={myImg}
    alt="person"
  />
</motion.div>




        <div className={css.lowerElements}>
          <motion.div variants={fadeIn("right", "tween", 0.3, 1)} className={css.experience}>
            <div className="primaryText">3</div>
            <div className="secondaryText">
              <div>Years</div>
              <div>Experience</div>
            </div>
          </motion.div>

<motion.div
  variants={fadeIn("left", "tween", 0.5, 1)}
  className={css.certificate}
>
  <img src={SLIITLOGO} alt="SLIIT Logo" />
  <span>BSc (Hons) Information Technology</span>
  <span>Specializing in Software Engineering</span>
</motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
