import React from 'react';
import {motion} from 'framer-motion'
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
const CustomSVG = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      width="75"
      height="75"
      x="0"
      y="0"
      viewBox="0 0 682.667 682.667"
      style={{ enableBackground: 'new 0 0 512 512' }}
    >
      <g>
        <defs>
          <clipPath id="a" clipPathUnits="userSpaceOnUse">
            <path d="M0 512h512V0H0Z" fill="#000000" opacity="1" />
          </clipPath>
        </defs>
        <g clipPath="url(#a)" transform="matrix(1.33333 0 0 -1.33333 0 682.667)">
          <motion.path
          variants={icon}
          initial="hidden"
          animate="visible"
          transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            d="M0 0v-115.392"
            transform="translate(162.336 122.892)"
            fill="none"
            stroke="#a8e1e1"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
          />
          <motion.path
          variants={icon}
          initial="hidden"
          animate="visible"
          transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            d="M0 0a174.35 174.35 0 0 1-37.233 3.594c-55.011-.586-103.954-27.034-135.346-67.629"
            transform="translate(287.017 460.751)"
            fill="none"
            stroke="#a8e1e1"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
          />
          <motion.path
          variants={icon}
          initial="hidden"
          animate="visible"
          transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            d="M0 0v91.569l50.539 4.585c12.321 1.118 21.195 12.328 19.455 24.577l-9.152 64.416 27.466 11.539c5.068 2.128 7.511 7.912 5.506 13.029l-22.98 58.649a148.79 148.79 0 0 0-9.14 36.262 173.601 173.601 0 0 1-1.449 9.618"
            transform="translate(362.143 7.5)"
            fill="none"
            stroke="#a8e1e1"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
          />
          <motion.path
          variants={icon}
          initial="hidden"
          animate="visible"
          transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            d="m0 0-44.167 44.167a6.323 6.323 0 0 1-8.943 0l-87-87a6.323 6.323 0 0 1 0-8.943l21.32-21.32c3.458-3.458 9.444-1.871 10.593 2.883 1.371 5.674 4.397 11.03 9.079 15.298 11.564 10.544 29.558 10.466 41.032-.177 12.692-11.772 12.968-31.607.843-43.732a30.2 30.2 0 0 0-14.162-8.003c-4.813-1.187-6.533-7.121-3.028-10.626l21.323-21.323a6.323 6.323 0 0 1 8.943 0l21.322 21.323c3.506 3.505 9.441 1.785 10.627-3.027a30.208 30.208 0 0 1 8.002-14.164c12.125-12.125 31.961-11.849 43.734.843 10.641 11.474 10.72 29.468.176 41.033-4.268 4.682-9.624 7.708-15.298 9.079-4.754 1.148-6.341 7.135-2.883 10.593l21.32 21.32a6.323 6.323 0 0 1 0 8.943L25.028-25.028"
            transform="translate(384.206 458.48)"
            fill="none"
            stroke="#a8e1e1"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
          />
          <motion.path
          variants={icon}
          initial="hidden"
          animate="visible"
          transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            d="M0 0c-6.329.292-12.256-1.355-17.237-4.398-4.174-2.549-9.53.562-9.53 5.452v30.151a6.324 6.324 0 0 1-6.324 6.324h-123.036a6.324 6.324 0 0 1-6.324-6.324V-91.831a6.324 6.324 0 0 1 6.324-6.324h30.151c4.891 0 8.001 5.356 5.452 9.529-3.043 4.981-4.69 10.909-4.398 17.237.722 15.633 13.501 28.302 29.14 28.889 17.299.651 31.519-13.18 31.519-30.327A30.208 30.208 0 0 0-68.618-88.5c-2.565-4.243.416-9.655 5.373-9.655h30.154a6.324 6.324 0 0 1 6.324 6.324v30.155c0 4.956 5.413 7.937 9.655 5.373a30.193 30.193 0 0 1 15.674-4.356c17.147 0 30.977 14.221 30.327 31.52C28.302-13.501 15.633-.722 0 0Z"
            transform="translate(217.794 358.269)"
            fill="none"
            stroke="#a8e1e1"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
          />
          <motion.path
          variants={icon}
          initial="hidden"
          animate="visible"
          transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            d="M0 0v-40.643a6.323 6.323 0 0 1 6.324-6.323H129.36a6.324 6.324 0 0 1 6.325 6.323v30.152c0 4.89-5.356 8.001-9.53 5.451-4.981-3.043-10.908-4.689-17.237-4.398-15.633.722-28.302 13.502-28.89 29.14-.649 17.299 13.181 31.52 30.328 31.52a30.203 30.203 0 0 0 15.674-4.356c4.242-2.564 9.655.416 9.655 5.373v30.155a6.324 6.324 0 0 1-6.325 6.324H99.206c-4.957 0-7.937 5.412-5.373 9.655a30.198 30.198 0 0 1 4.355 15.673c0 17.147-14.22 30.978-31.519 30.328-15.639-.588-28.418-13.257-29.14-28.889-.292-6.329 1.355-12.256 4.398-17.238 2.55-4.173-.561-9.529-5.451-9.529H6.324A6.324 6.324 0 0 1 0 82.394V35.395"
            transform="translate(55.343 171.396)"
            fill="none"
            stroke="#a8e1e1"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
          />
          <motion.path
          variants={icon}
          initial="hidden"
          animate="visible"
          transition={{ duration: 3,repeat: Infinity, repeatType: "loop"}} 
            d="M0 0h27.722a6.324 6.324 0 0 1 6.324 6.324V129.36a6.324 6.324 0 0 1-6.324 6.324H-5.159a6.324 6.324 0 0 1-6.324-6.324V99.206c0-4.957-5.413-7.937-9.655-5.373a30.209 30.209 0 0 1-15.674 4.356c-17.147 0-30.977-14.221-30.328-31.52.588-15.639 13.257-28.418 28.889-29.14 6.329-.291 12.256 1.355 17.237 4.398 4.174 2.55 9.529-.561 9.529-5.451V6.324A6.324 6.324 0 0 1-5.158 0"
            transform="translate(192.538 55.343)"
            fill="none"
            stroke="#a8e1e1"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
          />
        </g>
      </g>
    </svg>
  );
};

export default CustomSVG;
