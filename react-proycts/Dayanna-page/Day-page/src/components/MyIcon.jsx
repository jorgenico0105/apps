import React from 'react';
import { motion } from 'framer-motion';

const icon = {
  hidden: {
    pathLength: 0,
    fill: "rgba(255, 255, 255, 0)"
  },
  visible: {
    pathLength: 1,
    fill: "rgba(255, 255, 255, 0)"
  }
};

const MyIcon = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 682.667 682.667" 
      style={{ enableBackground: 'new 0 0 512 512' }}
      xmlSpace="preserve"
      {...props} 
    >
      <g>
        <defs>
          <clipPath id="a" clipPathUnits="userSpaceOnUse">
            <path d="M0 512h512V0H0Z" fill="#000000" opacity="1" />
          </clipPath>
        </defs>
        <g clipPath="url(#a)" transform="matrix(1.33333 0 0 -1.33333 0 682.667)">
          <motion.path
            d="M0 0c28.035-14.765 47.149-44.187 47.149-78.074 0-28.419-13.443-53.698-34.317-69.825"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(457.351 414.148)"
            fill="none"
            stroke="#ffffff"
          />
          <motion.path
            d="M0 0a88.535 88.535 0 0 0 1.911-18.343c0-48.702-39.481-88.183-88.183-88.183-4.063 0-8.063.275-11.98.807"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(422.423 218.135)"
            fill="none"
            stroke="#ffffff"
          />
          <motion.path
            d="M0 0c11.284 18.349 31.547 30.584 54.668 30.584 20.235 0 38.281-9.372 50.035-24.01"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(257.433 425.74)"
            fill="none"
            stroke="#ffffff"
          />
          <motion.path
            d="M0 0c11.759 13.568 29.118 22.149 48.482 22.149 35.419 0 64.133-28.713 64.133-64.132a64.005 64.005 0 0 0-3.919-22.126"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(343.786 450.207)"
            fill="none"
            stroke="#ffffff"
          />
          <motion.path
            d="M0 0c5.662-9.56 8.912-20.717 8.912-32.633 0-29.841-20.381-54.922-47.982-62.082"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(463.522 280.525)"
            fill="none"
            stroke="#ffffff"
          />
          <motion.path
            d="M0 0c.188-2.123.284-4.272.284-6.444 0-34.146-23.721-62.752-55.583-70.239"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(343.884 110.037)"
            fill="none"
            stroke="#ffffff"
          />
          <motion.path
            d="m0 0 .02 36.17h-.042c-28.302 35.014-73.109 56.134-122.636 51.342-74.25-7.185-129.504-73.874-125.638-148.37 7.316-140.962 179.1-263.28 232.562-298.038 6.794-4.416 15.733.475 15.733 8.578v318.255"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(255.987 392.187)"
            fill="none"
            stroke="#ffffff"
          />
          <motion.path
            d="M0 0c-26.565 0-48.1 21.535-48.1 48.1"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(304.085 183.759)"
            fill="none"
            stroke="#ffffff"
          />
          <motion.path
            d="M0 0c-26.564 0-48.1 21.535-48.1 48.1"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(386.756 307.515)"
            fill="none"
            stroke="#ffffff"
          />
          <motion.path
            d="M0 0c-4.072 14.966-.61 30.205 8.078 41.685"
            variants={icon}
            initial="hidden"
            animate="visible"
            transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            style={{ strokeWidth: 15, strokeLinecap: 'round', strokeLinejoin: 'round', strokeMiterlimit: 10 }}
            transform="translate(348.373 275.449)"
            fill="none"
            stroke="#ffffff"
          />
        </g>
      </g>
    </svg>
  );
};

export default MyIcon;
