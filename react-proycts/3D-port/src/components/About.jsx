import React from 'react'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion'
import { styles } from '../styles'
import { services } from '../constants'
import { fadeIn, textVariant } from '../utils/motion'
import SectionWrapper from '../hoc/SectionWrapper'




const About = () => {
  const ServiceCard=({index,title,icon})=>{
    return(
      <Tilt className='xs:w-[250px] w-full'>
        <motion.div
        variants={fadeIn("right","spring",0.5*index,0.74)}
        className='w-full green-pink-gradient p-[1px] shadow-card rounded-[20px]'
        >
            <div
            options={{
              max:45,//angulo
              scale:1,//cuanto crece
              speed:450// velocidad 
            }}
            className='bg-tertiary rounded-[20px] py-5 px-12 h-[280px] flex justify-evenly items-center flex-col'
            >
              <img src={icon} alt="icono" className='w-16 h-16 object-contain' />
              <h3 className='text-white text-[20px] text-center'>{title}</h3>
            </div>
        </motion.div>
      </Tilt>

    )
  }
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview</h2>
      </motion.div>
      <motion.p variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-7'
      >
        I am a Mechatronics Engineer with experience in developing web applications for
        small businesses. For web development, I have trained with various technological
        tools. On the front end, I have learned from the basics, such as HTML and CSS, to
        JavaScript and two of its main frameworks, Angular and React. Similarly, on the
        back end, I have used Node.js, where I have worked with APIs, HTTP requests,
        authentication, and databases. I am also proficient with the microframework Flask
        in Python and ASP.NET for backend technologies. As a mechatronics engineer, I
        have also worked with robotics, using software like ROS and Gazebo for simulations,
        as well as with the Linux operating system, particularly with Ubuntu extensions.
      </motion.p>
      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service,index)=>(
          <ServiceCard key={service.title} index={index} {...service}></ServiceCard>
        ))}
      </div>
    </>
  )
}

export default  SectionWrapper(About,'about')