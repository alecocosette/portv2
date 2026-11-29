'use client';
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import localFont from 'next/font/local'
import arrow from '../arrownew.png';
import rockyAsset from '../rockyAsset-removebg-preview.png'


// logos
import sreal from './ist.jpg';
import gpk from './gpklogo.webp';
import kh from './profilepicture.svg';
import bny from './BNY.png';


// pictures at the bottom
import exp1 from '../experience1.jpg';
import exp2 from '../experience2.png';
import exp3 from '../experience3.jpg';
import exp5 from '../experience5.jpg';
import mog from './mog.png';
import outreachPic from './outreachPic.png';
import thumbs from './thumbs.png';

// highlights
import reels from './reel.jpg';
import gpkexp from '../gpkexp.jpg';

import StarBackground from "../components/StarBackground";

export const anotherMarioFont = localFont({
  src:'../mario-party-hudson/dicecondesedlight.ttf',
  variable: '--font-anotherMario'
});

// logos
const srealLogo = sreal;
const gpkLogo = gpk;
  const khLogo = kh;
const bnyLogo = bny;
// highlights
const reelsIm = reels;
const expImage = gpkexp;

  

// pictures at the bottom
  const outreachPicIm = outreachPic;
  const aurafarmIm = '/srealShow.webp';
  const ex1 = exp1;
  const ex2 = exp2;
  const ex3 = exp3;
  const ex5 = exp5;
const mogging = mog;
  const thumbsIm = thumbs;

const rockyIm = rockyAsset;
  const arrowIm = arrow;
   const aleImageList = [{src: aurafarmIm, alt: "Aurafarm Instagram"}, {src: outreachPicIm, alt:"Outreach Team Pictures"}, {src: ex1, alt: "Kickstart End"},  {src: ex3, alt:"Scholarship Received"}, {src: mogging, alt: "Mogging"}, {src: ex5, alt: "Scholarship Everybody"}, {src: expImage, alt: "KHVIII GPK Event"}, {src: thumbsIm, alt: "Alejandro Thumbs Up"}];
   const aleListSize = aleImageList.length;
    const NavButtons = () => ( 
   <div className= "grid grid-cols-2 md:flex md:justify-center md:items-center gap-15 w-full  md:px-0">
    <Link href="/" passHref>  <button className="bg-red-600 hover:scale-105 text-center hover:bg-purple-700 text-white font-semibold rounded-2xl md:rounded-4xl shadow-md transition text-xl md:text-5xl py-2 md:py-4 w-full md:w-82 h-15 md:h-20 tracking-widest [text-shadow:-2px_3px_#000] md:[text-shadow:-3px_6px_#000000,_-5px_-2px_#000000,_3px_3px_#000000,_-3px_3px_#000000]">HOME</button></Link>
    <Link href="/projects" passHref><button className={'bg-amber-300 hover:scale-105 hover:bg-purple-700 text-white font-semibold rounded-2xl md:rounded-4xl shadow-md transition text-xl md:text-5xl py-2 md:py-4 w-full md:w-82 h-15 md:h-20 tracking-widest [text-shadow:-2px_3px_#000]  md:[text-shadow:-3px_6px_#000000,_-5px_-2px_#000000,_3px_3px_#000000,_-3px_3px_#000000]'}>PROJECTS</button> </Link>
     <Link href="/experience" passHref><button className={'bg-blue-500 hover:scale-105 hover:bg-purple-700 text-white font-semibold rounded-2xl md:rounded-4xl shadow-md transition text-xl md:text-5xl py-2 md:py-4 w-full md:w-82 h-15 md:h-20 [text-shadow:-2px_3px_#000] md:[text-shadow:-3px_6px_#000] md:[text-shadow:-3px_6px_#000000,_-5px_-2px_#000000,_3px_3px_#000000,_-3px_3px_#000000]'}>EXPERIENCE</button>  </Link>
    <Link href="/about" passHref> <button className={' bg-emerald-400 hover:scale-105 text-white hover:bg-purple-700 font-semibold rounded-2xl md:rounded-4xl shadow-md transition text-xl md:text-5xl py-2 md:py-4 w-full md:w-82 h-15 md:h-20 tracking-widest [text-shadow:-2px_3px_#000] md:[text-shadow:-3px_6px_#000] md:[text-shadow:-3px_6px_#000000,_-5px_-2px_#000000,_3px_3px_#000000,_-3px_3px_#000000] '}>ABOUT</button></Link>
    </div>
    ); 
    
  
    
    
const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 400 : -400, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -400 : 400, opacity: 0 }),
};
const slideTransition = { type: "spring" as const, stiffness: 300, damping: 20 };

     export default function ExperiencePage(){
        const [topImageIndex, setTopImageIndex] = useState(0);
        const [topDirection, setTopDirection] = useState(1);
        const updateImage = (
            setter: React.Dispatch<React.SetStateAction<number>>,
            directionSetter: React.Dispatch<React.SetStateAction<number>>,
            direction: number,
            listSize: number
        ) => {
            directionSetter(direction);
            setter((prevIndex) => {
                let newIndex = prevIndex + direction;
                if (newIndex < 0) newIndex = listSize - 1;
                if (newIndex >= listSize) newIndex = 0;
                return newIndex;
            });
        };
        const currentTopImage = aleImageList[topImageIndex];

      return (
        
                  <div className={`relative min-h-screen font-sans p-8 ${anotherMarioFont.className} w-full flex flex-col items-center`}>
          <StarBackground/>
          <header className="flex justify-between items-center w-full mb-15"> 
          <NavButtons />
          </header>
         
  <motion.div
initial={{ opacity: 0, y: 50 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: "-50px" }}
transition={{ type: "spring", stiffness: 100, damping: 15 }}
className="flex flex-col md:flex-row md:space-x-25 md:mt-3 items-center justify-center"
>


         <div className="flex flex-col space-y-20 mt-6 items-center justify-center">
          <motion.a
            href="https://sreal.ucf.edu/" target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="flex flex-col-reverse md:flex-row items-center md:items-start w-[95vw] md:w-full md:max-w-6xl h-auto md:h-80 md:opacity-75 hover:opacity-100 bg-gray-600 rounded-2xl p-4 md:px-4 md:py-6"
        >




  <div className="flex flex-col flex-1 mt-4 md:mt-0">
    <span className="
      text-white text-3xl md:text-7xl
      leading-tight md:leading-none mb-2
      [text-shadow:3px_3px_#000] md:[text-shadow:5px_5px_#000000,_-4px_-4px_#000000,_5px_-5px_#000000,_-5px_5px_#000000]
    ">
      Software Engineer Intern
    </span>

    <span className="text-white text-xl md:text-3xl mb-4 [text-shadow:2px_2px_#000] md:[text-shadow:2px_2px_#000000,_-2px_-2px_#000000,_3px_-3px_#000000,_-3px_3px_#000000]">
      Institute for Simulation and Training (May 2026 - Present)
    </span>

    <div className="text-white text-sm md:text-lg space-y-2 leading-relaxed">
      <p>I built and tested XR tools that let people using different headsets share the same virtual space.</p>
      <p>I helped keep that space aligned as people moved around and made it easier to set up demos on multiple headsets.</p>
      <p>I also prototyped a way to keep track of objects when they went out of view.</p>
    </div>
  </div>

  <Image
    src={srealLogo}
    alt="SREAL Logo"
    className="w-32 h-32 rounded-2xl md:w-70 md:h-70 bg-white self-center md:justify-right items-right"
  />
        </motion.a>
          <motion.a
            href="https://www.bny.com/corporate/global/en.html" target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="flex flex-col-reverse md:flex-row items-center w-[95vw] md:w-full md:max-w-6xl h-auto md:min-h-80 md:opacity-75 hover:opacity-100 bg-gray-950 rounded-2xl p-4 md:px-4 md:py-6"
        >




  <div className="flex flex-col flex-1 mt-4 md:mt-0">
    <span className="
      text-white text-3xl md:text-7xl
      leading-tight md:leading-none mb-2
      [text-shadow:3px_3px_#000] md:[text-shadow:5px_5px_#000000,_-4px_-4px_#000000,_5px_-5px_#000000,_-5px_5px_#000000]
    ">
      Software Engineer Intern
    </span>

    <span className="text-white text-xl md:text-3xl mb-4 [text-shadow:2px_2px_#000] md:[text-shadow:2px_2px_#000000,_-2px_-2px_#000000,_3px_-3px_#000000,_-3px_3px_#000000]">
      BNY (Aug 2026 - Nov 2026)
    </span>

    <div className="text-white text-sm md:text-lg space-y-2 leading-relaxed">
      <p>I helped deploy a banking platform on Azure and troubleshoot issues across its services.</p>
      <p>I improved how the platform handled slow requests and tested how it responded to outages.</p>
      <p>I used Terraform to bring services back after a cluster failure.</p>
    </div>
  </div>

  <div className="relative w-32 h-32 md:w-70 md:h-70 flex-shrink-0 self-center">
    <Image
      src={bnyLogo}
      alt="BNY Logo"
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 md:w-100 md:h-100  rounded-2xl object-contain"
    />
  </div>
        </motion.a>


        
          <motion.a 
            href="https://linktr.ee/GPKnights" target="_blank" rel="noopener noreferrer" 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="flex flex-col-reverse md:flex-row items-center w-[95vw] md:w-full md:max-w-6xl h-auto md:min-h-80 md:opacity-75 hover:opacity-100 bg-red-950 rounded-2xl p-4 md:px-4 md:py-6"
        >




  <div className="flex flex-col flex-1 mt-4 md:mt-0">
    <span className="
      text-white text-3xl md:text-7xl
      leading-tight md:leading-none mb-2
      [text-shadow:3px_3px_#000] md:[text-shadow:5px_5px_#000000,_-4px_-4px_#000000,_5px_-5px_#000000,_-5px_5px_#000000]
    ">
      President
    </span>

    <span className="text-white text-xl md:text-3xl mb-4 [text-shadow:2px_2px_#000] md:[text-shadow:2px_2px_#000000,_-2px_-2px_#000000,_3px_-3px_#000000,_-3px_3px_#000000]">
      Graphics Programming Knights (Apr 2026 - Present)
    </span>

    <div className="text-white text-sm md:text-lg space-y-2 leading-relaxed">
      <p>I help create collaborations with other clubs on campus for different events.</p>
      <p>During this time, I aided in setup for a Render Jam in October 2025.</p>
      <p>I also work on workshops relating to mathematics necessary or on different game engines such as Unity.</p>
      <p>As one of the founders, it is my duty to ensure a growing and safe community.</p>
    </div>
  </div>

  <div className="relative w-32 h-32 md:w-70 md:h-70 flex-shrink-0 self-center">
    <Image
      src={gpkLogo}
      alt="GPK Logo"
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 md:w-120 md:h-120  rounded-2xl object-contain"
    />
  </div>
        </motion.a>
         
          <motion.a 
            href="https://blade.knighthacks.org" target="_blank" rel="noopener noreferrer" 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="flex flex-col-reverse md:flex-row items-center md:items-start w-[95vw] md:w-full md:max-w-6xl h-auto md:h-80 md:opacity-75 hover:opacity-100 bg-[#a927b8] rounded-2xl p-4 md:px-4 md:py-6"
        >
<div className="flex flex-col flex-1 mt-4 md:mt-0">
    <span className="
      text-white text-3xl md:text-7xl 
      leading-tight md:leading-none mb-2
      [text-shadow:3px_3px_#000] md:[text-shadow:5px_5px_#000000,_-4px_-4px_#000000,_5px_-5px_#000000,_-5px_5px_#000000]
    ">
      Outreach Team Member
    </span>

    <span className="text-white text-xl md:text-3xl mb-4 [text-shadow:2px_2px_#000] md:[text-shadow:2px_2px_#000000,_-2px_-2px_#000000,_3px_-3px_#000000,_-3px_3px_#000000]">
      Knight Hacks (Jan 2026 - Present)
    </span>

    {/* DESCRIPTION: REMOVE whitespace-nowrap so text wraps on phones */}
    <div className="text-white text-sm md:text-lg space-y-4 leading-relaxed">
      <p>I coordinate campus engagement for our hackathon and technical events. I represent the organization at university events, speak with students about joining project teams, and onboard new members into our development community.</p>
      <p>I also assist in planning workshops and recruitment campaigns, organize communication across social media and Discord.</p>
      <p>I help grow participation and lower the barrier to entry for students who have never contributed to projects before.</p>

      
    </div>
  </div>

  <Image 
    src={khLogo} 
    alt="kh Logo" 
    className="w-32 h-32 rounded-2xl md:w-70 md:h-70 bg-black self-center md:justify-right items-right" 
  /> 
        </motion.a>

  



       

<div className="flex flex-col items-center justify-center">
                                       <motion.span 
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 12 }}
      className="md:text-6xl text-4xl text-center md:mt-10 md:mb-6 md:[text-shadow:5px_5px_#000000,_-4px_-4px_#000000,_5px_-5px_#000000,_-5px_5px_#000000]"
    >
      Experience Highlights 
    </motion.span>
                                        <div className="flex flex-col space-y-20 mt-6 items-center justify-center">
                                                  <motion.a 
            href="https://itch.io/jam/render-jam" target="_blank" rel="noopener noreferrer" 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="flex flex-col-reverse md:flex-row items-center md:items-start w-[95vw] md:w-full md:max-w-6xl h-auto md:h-80 md:opacity-75 hover:opacity-100 bg-gray-600 rounded-2xl p-4 md:px-4 md:py-6"
        >
           <div className="flex flex-col flex-1 mt-4 md:mt-0">
                                            <span className="
                                              text-white text-3xl md:text-7xl 
                                              leading-tight md:leading-none mb-2
                                              [text-shadow:3px_3px_#000] md:[text-shadow:5px_5px_#000000,_-4px_-4px_#000000,_5px_-5px_#000000,_-5px_5px_#000000]
                                            ">
                                              GPK x GDK: Fall 2025 Render Jam 
                                            </span>
                                        
                                            <span className="text-white text-xl md:text-3xl mb-4 [text-shadow:2px_2px_#000] md:[text-shadow:2px_2px_#000000,_-2px_-2px_#000000,_3px_-3px_#000000,_-3px_3px_#000000]">
                                              Platform: itch.io
                                            </span>
                                        
                                            <div className="text-white text-sm md:text-lg space-y-2 leading-relaxed">
                                              <p>Collaboration with the Game Development Knights Organization for a Game Jam exploring graphics and shading techniques.</p>
                                              <p>Around participation of 30 people and 5 projects submitted at the end of the Jam.</p>
                                            </div>
                                          </div>
                                        
                                          <Image 
                                            src={ex2} 
                                            alt="Render Jam Picture" 
                                            className="w-32 h-32 md:w-90 md:h-70 rounded-xl bg-purple-500 self-center md:justify-right items-right" 
                                          /> 
        </motion.a>
                                               <motion.a 
            href="https://www.instagram.com/knighthacks/" target="_blank" rel="noopener noreferrer" 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="flex flex-col-reverse md:flex-row items-center md:items-start w-[95vw] md:w-full md:max-w-6xl h-auto md:h-80 md:opacity-75 hover:opacity-100 bg-pink-800 rounded-2xl p-4 md:px-4 md:py-6"
        >
            <div className="flex flex-col flex-1 mt-4 md:mt-0">
                                            <span className="
                                              text-white text-3xl md:text-7xl 
                                              leading-tight md:leading-none mb-2
                                              [text-shadow:3px_3px_#000] md:[text-shadow:5px_5px_#000000,_-4px_-4px_#000000,_5px_-5px_#000000,_-5px_5px_#000000]
                                            ">
                                              Knight Hacks' Spring 2026 Reels Campaign
                                            </span>
                                        
                                            <span className="text-white text-xl md:text-3xl mb-4 [text-shadow:2px_2px_#000] md:[text-shadow:2px_2px_#000000,_-2px_-2px_#000000,_3px_-3px_#000000,_-3px_3px_#000000]">
                                              Platform: Instagram
                                            </span>
                                        
                                            {/* DESCRIPTION: REMOVE whitespace-nowrap so text wraps on phones */}
                                            <div className="text-white text-sm md:text-lg space-y-4 leading-relaxed">
                                                <p>Multiple appeareances on Knight Hacks' Instagram promoting workshops and meetings.</p>
                                              <p>Average of 5000+ views per post with a significant turnout to events.</p>
                                        
                                              
                                            </div>
                                          </div>
                                        
                                          <Image 
                                            src={reelsIm} 
                                            alt="KH Reels" 
                                            className="w-32 h-32 md:w-40 md:h-70 rounded-xl bg-black self-center md:justify-right items-right" 
                                          /> 
        </motion.a>
                                        
                                        
                                        
                                               
                                        
                                                
                                        
                                                       
                                                    
                                                </div>
                               
                                           
                                                
                                                    
         </div>
        </div>
        </motion.div>
        <span className="md:text-6xl text-4xl text-center md:mt-10 md:mb-12 md:[text-shadow:5px_5px_#000000,_-4px_-4px_#000000,_5px_-5px_#000000,_-5px_5px_#000000]">
          Awesome pictures of my Experiences!
        </span>

        <motion.div
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-75 h-65 md:w-130 md:h-90 overflow-hidden flex items-center justify-center md:mb-4 md:-mt-7 relative rounded-4xl"
        >
          <AnimatePresence custom={topDirection} mode="sync">
            <motion.div
              key={topImageIndex}
              custom={topDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="w-full h-full absolute inset-0"
            >
              <Image
                src={currentTopImage.src}
                alt={currentTopImage.alt}
                 width={800}
                height={600}
                className="object-cover rounded-4xl w-full h-full"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <div className="flex md:space-x-45 space-x-10 items-center justify-center">
          <button onClick={()=>updateImage(setTopImageIndex,setTopDirection,-1,aleListSize)} className="text-4xl hover:text-red-500 transition hover:scale-125">
            <Image src={arrowIm} alt="Left Arrow" className="w-10 h-10 md:w-15 md:h-15 transform rotate-180"/>
          </button>
          <Image src={rockyIm} alt="Rocky Icon" className="w-15 h-10 md:w-20 md:h-15 hover:scale-110" />
          <button onClick={()=>updateImage(setTopImageIndex,setTopDirection,1,aleListSize)} className="text-4xl hover:text-red-500 transition hover:scale-125">
            <Image src={arrowIm} alt="Right Arrow" className="w-10 h-10 md:w-15 md:h-15"/>
          </button>
        </div>

               
            
        </div>      ); }