import React from 'react'
import 'boxicons/css/boxicons.min.css';

const Header = () => {

    const toggleMenu = () => {
        // Get the mobile menu element 
        const mobileMenu = document.getElementById('mobileMenu');

        // if the menu is hidden, show it. If it's visible, hide it.
        if(mobileMenu.classList.contains('hidden')){
            mobileMenu.classList.remove('hidden');
        }else{
            mobileMenu.classList.add('hidden');
        }
    }

  return (
    <header className="flex justify-between items-center py-4 px-4 lg:px-20 text-white">
        <h1
        data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500"
        className='text-3xl md:text-4xl lg:text-5xl font-light m-0 '>
            MCODE
        </h1>

        {/* Desktop Navigation */}
        <nav className='hidden md:flex items-center gap-12'>
            <a
            data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1000"
            href="#" className='text-base tracking-wider transition-colors hover:text-gray-300 z-50'>
                COMPANY
            </a>
            <a
            data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500"
            href="#" className='text-base tracking-wider transition-colors hover:text-gray-300 z-50'>
                FEATURES
            </a>
            <a
            data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="2000"
            href="#" className='text-base tracking-wider transition-colors hover:text-gray-300 z-50'>
                RESOURCES
            </a>
            <a
            data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="2500"
            href="#" className='text-base tracking-wider transition-colors hover:text-gray-300 z-50'>
                DOCS
            </a>
        </nav>

      <button
  className="border hidden md:block py-3 px-8 rounded-full font-medium 
             transition-all duration-500 ease-in-out 
             hover:scale-105 hover:shadow-lg 
             hover:text-white hover:bg-[#4E23CF] 
             bg-white text-[#4E23CF] text-center cursor-pointer z-50"
  data-aos="zoom-in-left"
>
            SIGN IN
        </button>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className='md:hidden text-3xl p-2 z-50'>
            <i class='bx bx-menu'></i>
        </button>

        {/* Mobile Menu - Hidden By Default */}
        <div id='mobileMenu' className="fixed top-16 bottom-0 right-0 left-0 p-5 md:hidden z-40 bg-black bg-opacity-70 backdrop-blur- md">
            <nav className="flex flex-col gap-6 items-center">
               <a href="#" className='text-base tracking-wider transition-colors hover:text-gray-300 z-50'>
                   COMPANY
               </a>
               <a href="#" className='text-base tracking-wider transition-colors hover:text-gray-300 z-50'>
                   FEATURES
                </a>
                <a href="#" className='text-base tracking-wider transition-colors hover:text-gray-300 z-50'>
                   RESOURCES
                </a>
                <a href="#" className='text-base tracking-wider transition-colors hover:text-gray-300 z-50'>
                   DOCS
                </a>
            </nav>
        </div>
    </header>
  )
}

export default Header