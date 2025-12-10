import React, { useEffect, useMemo } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import MyIcon from './MyIcon'

import { useDispatch, useSelector } from 'react-redux'
import {setScroll} from '../store/slices/SliceScroll.js'

const Navar = () => {
    const location = useLocation()
    const dispatch = useDispatch();
    const scrolled = useSelector((state) => state.scroll.scrolled);
    const isHome = useMemo(() => location.pathname === '/', [location.pathname])
    useEffect(() => {
        const handleScroll = () => {
          const scrollTop = window.scrollY;
          dispatch(setScroll(scrollTop > 100));
        };
    
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
      }, [dispatch]);
      console.log(scrolled)
    return (
        <div>
            <nav className={`fixed z-10 top-0 transition-colors flex justify-evenly w-full items-center gap-64 p-3 ${isHome ? '' : 'bg-[#95d2d2]'} 
            ${scrolled && isHome ? 'bg-[#95d2d2]':''}
            `}>
                <div>
                     <MyIcon style={{ width: '70px', height: '70px',stroke:isHome ? '#fff' : ''}}></MyIcon>
                </div>
                <div>
                    <h1 className={`font-bold text-white text-lg ${isHome ? 'text-white ':''} ${scrolled && isHome ? ' text-white':''}`}>Dayanna Vivanco</h1>
                </div>
                <div className='flex gap-4'>
                    <NavLink
                        className={({ isActive }) =>
                            `font-bold text-[17px] text-white p-2 transition-colors border-b-4  hover:border-white ${isActive ? 'border-white ' : 'border-transparent'} 
                            ${isHome?'text-white border-transparent hover:border-white':''}
                            ${isHome && isActive ? "border-b-white":''}
                            ${scrolled && isHome ? ' transition-all text-black border-b-black':''}
                        `
                        }
                        to='/'
                    >Sobre Mi</NavLink>
                    <NavLink
                       className={({ isActive }) =>
                        `font-bold text-[17px] transition-colors text-white p-2 border-b-4  hover:border-white ${isActive ? 'border-white' : 'border-transparent'}
                    ${isHome?'text-white border-transparent hover:border-white':''}
                       
                        `
                        }
                        to='/experiencia'
                    >Experiencia</NavLink>
                    <NavLink
                        className={({ isActive }) =>
                            `font-bold text-[17px] transition-colors text-white p-2 border-b-4  hover:border-white ${isActive ? 'border-white' : 'border-transparent'}
                        ${isHome  ?'text-white border-transparent hover:border-white':''}
                        
                        `
                        }
                        to='/contact'
                    >Contacto</NavLink>
                </div>
            </nav>
        </div>
    )
}

export default Navar