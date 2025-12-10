import React, { useMemo, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navar from './Navar';
import { motion } from 'framer-motion';
import { textVariant } from '../utils/motion';

const Header = () => {
  const location = useLocation();
  const isHome = useMemo(() => location.pathname === '/', [location.pathname]);
  const [imageHeight, setImageHeight] = useState(90);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      setImageHeight(Math.max(100 - scrollPos * 0.1, 10));
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`${isHome ? 'relative bg-header bg-center bg-cover' : ''}`}
      style={isHome ? { height: `${imageHeight}vh` } : {}}
    >
      {isHome && <div className="absolute inset-0 bg-black opacity-50"></div>}
      <Navar />
      {isHome && (
        <div className="absolute left-[35%] top-[40%] flex flex-col gap-8 items-center">
          <motion.h1
            variants={textVariant()}
            initial="hidden"
            whileInView="show"
            className="text-white font-bold text-4xl"
          >
            Hola Soy texto y debo ir aqui !!
          </motion.h1>
          <motion.p
            variants={textVariant()}
            initial="hidden"
            whileInView="show"
            className="text-white text-xl"
          >
            Subtexto y debo ir aqui
          </motion.p>
        </div>
      )}
    </header>
  );
};

export default Header;
