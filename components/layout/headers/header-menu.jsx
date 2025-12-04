import Link from 'next/link';
import React from 'react';

const MainMenu = () => {
    return (
            
            <ul className='flex'>
                <li className=''><Link href='/'>Home</Link></li>  
                <li className=''><Link href='/about-us'>About Us</Link></li>
                <li className=''><Link href='/services'>Services</Link></li>
                <li className=''><Link href='/portfolio-filter'>Project</Link></li>
                <li className=''><Link href='/blog'>Blog</Link></li>
                <li className=''><Link href='/contact-two'>Contact</Link></li>
               
            </ul>  
        
    );
};

export default MainMenu;