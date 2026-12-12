//import React, { useLayoutEffect, useState } from "react";
import React from "react";

//import { BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import GameJam from "./components/Gamejam.jsx";
import Games from "./components/Games.jsx"
import PageNotFound from "./components/404Page.jsx";
import About from "./components/About.jsx";
import ClickPop from "./components/ClickPop.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";
import BouncyButtons from "./components/BouncyButtons.jsx";

// Components
import Footer from "./components/Footer.jsx";

// Assets
import logo from "./assets/images/qgdc_logo.png";

// import `ChakraProvider` component
import { ChakraProvider, extendTheme } from '@chakra-ui/react';

// Chakra defaults to its own system font; point it at the per-design font variables instead.
const theme = extendTheme({ fonts: { heading: 'var(--font-display)', body: 'var(--font-body)' } });

// AOS Animations
import { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  var singlePage = true;
  useEffect(() => {
    AOS.init({ once: true }); // plays all animations only the first time you are on the page
    AOS.refresh();
  }, []);
  return (
    <ChakraProvider theme={theme}>
      <Router>
        {singlePage ? (
          <Header></Header>
        ) : (
          <div className='absolute top-0 left-0 z-10 w-full text-white bg-gradient-to-b from-black to-transparent'>
            <div className='flex items-center justify-center p-10'>
              <div className='flex items-center space-x-4'>
                <img src={logo} alt='Logo' className='w-67 h-60' />
                <div style={{ fontSize: 60, fontFamily: "NT Brick Sans", fontWeight: "700" }}>
                  Queen's <br></br> Game Dev <br></br> Club
                </div>
              </div>
            </div>
          </div>
        )}

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/home' element={<Home />} />
          <Route path='/gamejam' element={<GameJam />} />
          <Route path='/Games' element={<Games />} />
          <Route path='/Projects' element={<Navigate to='/Games' replace />} />
          <Route path='/About' element={<About />} />
          <Route path='*' element={<PageNotFound />} />
          {/* <Route path='/blog' element={<Blog />} /> */}
        </Routes>
        <Footer></Footer>
        <ClickPop />
        <SmoothScroll />
        <BouncyButtons />
      </Router>
    </ChakraProvider>

  );
}

export default App;
