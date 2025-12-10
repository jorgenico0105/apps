import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { useLocation } from 'react-router-dom'
import { useMemo } from 'react'
import { Outlet } from 'react-router-dom'


const Layout = () => {
  const location = useLocation();
  const isHome = useMemo(() => location.pathname === '/', [location.pathname]);
  return (
    <>
    <Header></Header>
    <main className={`mt-[110px]  ${isHome ?'mt-[-55px]' : ''}` }>
      <Outlet></Outlet>
    </main>
    <Footer></Footer>
    </>
  )
}

export default Layout