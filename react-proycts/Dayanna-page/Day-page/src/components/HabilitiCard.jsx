import React from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion';
import { fadeIn } from '../utils/motion';
import { Tilt } from 'react-tilt';

const HabilitiCard = () => {
    const hab = useSelector((state) => state.habilities.habilidades)
    return (
        <div className='flex items-center justify-between'>
            {hab.map((ha, index) => (
                <Tilt>
                    <motion.div
                        options={{
                            max: 45, // ángulo
                            scale: 1, // cuánto crece
                            speed: 450, // velocidad 
                        }}
                        key={ha.name}
                        variants={fadeIn("right", "sping", 0.5 * index, 1)}
                        initial='hidden'
                        whileInView='show'
                        className='card-hab'>
                        <div className='card-content flex flex-col justify-start gap-6'>
                            <h1 className='text-center text-white font-bold text-xl'>{ha.name}</h1>
                            <p className='text-center text-white'>{ha.description}</p>
                        </div>
                    </motion.div>
                </Tilt>
            ))}


        </div>
    )
}

export default HabilitiCard