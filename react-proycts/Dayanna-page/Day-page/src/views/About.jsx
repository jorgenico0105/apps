import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeIn, textVariant } from '../utils/motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLink } from '@fortawesome/free-solid-svg-icons';
import { NavLink } from 'react-router-dom';
import CustomIcon from '../components/icons/IconFrist';
import CustomSVG from '../components/icons/IconSecond';
import AccordionUse from '../components/AccordionUse';
import { db } from '../utils/data';
import { useDispatch } from 'react-redux';
import { setHab } from '../store/slices/Habilities';
import HabilitiCard from '../components/HabilitiCard';


const About = () => {
  const dispatch=useDispatch()
  useEffect(() => {
    dispatch(setHab(db))
  }, [dispatch])
  
  return (
    <>
      <section className='relative flex w-[1100px] m-auto gap-2  p-7'>
        <motion.div
          variants={fadeIn("right", "sping", 0.5, 1)}
          initial='hidden'
          whileInView='show'
          className='flex-1  flex items-center justify-center overflow-hidden h-[600px] rounded-3xl w-[370px] relative group'
        >
          <img src="/day.jpg" alt="Dayis" className='h-auto w-[400px] rounded-3xl justify-center items-center mask-image-gradient transition-transform duration-600 ease-in-out object-cover group-hover:brightness-50 group-hover:filter' />
          <button
            className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4 py-2 bg-[#d5f8f8] text-white rounded opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 flex gap-1 items-center'
          >
            <FontAwesomeIcon icon={faLink} size="2x" color="#fff" />
            <NavLink to='/experiencia' className={'font-bold'}>
              Ver Más
            </NavLink>
          </button>
        </motion.div>

        <div className='flex-1 flex flex-col justify-center items-center'>
          <motion.h1
            variants={textVariant()}
            initial='hidden'
            whileInView='show'
            className='text-4xl font-bold leading-[2] text-[#a8e1e1]'
          >
            Conóceme
          </motion.h1>
          <motion.p
            variants={textVariant()}
            initial='hidden'
            whileInView='show'
            className='leading-[2] text-justify'
          >
            Soy psicóloga clínica con una sólida formación y amplia experiencia en la atención a diversas poblaciones, incluyendo niños, jóvenes, adultos, adultos mayores y personas con discapacidades. Mi habilidad para aprender y adaptabilidad me permiten enfrentar nuevos desafíos con eficacia. Gracias a mi dedicación y organización, me comprometo a ofrecer un servicio de calidad, enfocándome en el bienestar y desarrollo de cada individuo. Mi objetivo es crear un espacio seguro y de apoyo para facilitar el crecimiento personal y emocional de mis pacientes.
          </motion.p>
        </div>

        {/* Posicionar íconos absolutamente */}
        <div className='absolute' style={{ top: '75%', left: '90%' }}>
          <CustomIcon />
        </div>
        <div className='absolute' style={{ top: '20%', left: '50%' }}>
          <CustomSVG />
        </div>

      </section>
      <section className='bg-gradient-to-b from-medio to-claro  p-28 relative overflow-hidden'>
        <motion.p 
        variants={textVariant()}
        initial='hidden'
        whileInView='show'
        className='text-center text-white uppercase font-black text-3xl  mb-12'>Preguntas Frecuentes</motion.p>
        <AccordionUse></AccordionUse>
      </section>
      <section className='bg-white w-4/5 m-auto p-10 mt-14 mb-9'>
        <motion.h1
        variants={textVariant()}
        initial='hidden'
        whileInView='show'
        className='text-medio text-4xl font-bold  text-center mb-16'
        >Especialidades</motion.h1>
        <HabilitiCard></HabilitiCard>
      </section>
    </>

  );
}

export default About;
