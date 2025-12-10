import React from 'react'
import WorkExp from '../components/Experience/WorkExp'
import Studies from '../components/Experience/Studies'
import { motion } from 'framer-motion'
import { fadeIn, textVariant } from '../utils/motion'


const Expirience = () => {
  return (
    <section className='mt-10 flex flex-col gap-10 p-7'>

      <div className='w-[50%] m-auto flex flex-col gap-10 max-lg:w-[100%]'>
        <div className='flex gap-10'> 
          <div className='flex-1 flex flex-col gap-14 items-center'>
            <motion.h1 
            variants={textVariant()}
            initial='hidden'
            whileInView='show'
            className='text-medio text-left text-3xl font-bold'>Msc. Dayanna Vivanco</motion.h1>
            <Studies></Studies>
          </div>
          <motion.div 
          variants={fadeIn("left", "sping", 0.5, 1)}
          initial='hidden'
          whileInView='show'
          className='flex-1 rounded-2xl overflow-hidden'>
            <img src="../img-2.jpg" alt="imagen" />
          </motion.div>
        </div>
        
        <div className='flex'> 
          <div className='flex-1 flex flex-col gap-7'>
          <h1 className='text-medio text-center text-3xl font-bold'>Experiencia Laboral</h1>
          <WorkExp></WorkExp>
          </div>
      
        </div>
  
      </div>

    </section>
  )
}

export default Expirience