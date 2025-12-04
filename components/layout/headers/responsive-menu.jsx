"use client"
import Link from 'next/link';
import React, { useState } from 'react';

const ResponsiveMenu = () => {
    const [activeMenu, setActiveMenu] = useState(null);
    const active = (value) => setActiveMenu(value === activeMenu ? null : value),
    activeIcon = (value) => (activeMenu == value ? "mean-clicked" : ""),
    activeSubMenu = (value) =>
    value == activeMenu ? { display: "block" } : { display: "none" };

    const [activeMenus, setActiveMenus] = useState(null);
    const actives = (value) => setActiveMenus(value === activeMenus ? null : value),
    activeIcons = (value) => (activeMenus == value ? "mean-clicked" : ""),
    activeSubMenus = (value) =>
    value == activeMenus ? { display: "block" } : { display: "none" };
  return (
    <>    
    <ul>
         <li className=''><Link href='/'>Home</Link></li>  
        <li className=''><Link href='/about-us'>About Us</Link></li>
                <li className=''><Link href='/services'>Services</Link></li>
                <li className=''><Link href='/portfolio/2-columns'>Project</Link></li>
                <li className=''><Link href='/blog'>Blog</Link></li>
                <li className=''><Link href='/contact-two'>Contact</Link></li>
		{/* <li className='menu-item-has-children'><Link href='#'>Services</Link>
            <ul className='sub-menu' style={activeSubMenu("services")}>
				<li><Link href='/services'>Services 01</Link></li>
				<li><Link href='/services-two'>Services 02</Link></li>
                <li><Link href='/services/business-model'>Services Details</Link></li>
			</ul>
            <a className={`mean-expand ${activeIcon("services")}`} onClick={() => active("services")}></a>
		</li> */}
        {/* <li className='menu-item-has-children'><Link href='#'>Project</Link>
            <ul className='sub-menu' style={activeSubMenu("project")}>
				<li><Link href='/portfolio-filter'>Project Filter</Link></li>
				<li className='menu-item-has-children'><Link href='#'>Project Grid</Link>
                    <ul className='sub-menu' style={activeSubMenus("grid")}>
						<li><Link href='/portfolio/2-columns'>2 Columns</Link></li>
						<li><Link href='/portfolio/3-columns'>3 Columns</Link></li>
						<li><Link href='/portfolio/4-columns'>4 Columns</Link></li>
					</ul>
                    <a className={`mean-expand ${activeIcons("grid")}`} onClick={() => actives("grid")}></a>
				</li>
                <li><Link href='/portfolio/business-analytics'>Project Details</Link></li>
            </ul>
            <a className={`mean-expand ${activeIcon("project")}`} onClick={() => active("project")}></a>
        </li> */}
        {/* <li className='menu-item-has-children'><Link href='#'>Blog</Link>
            <ul className='sub-menu' style={activeSubMenu("blog")}>
                <li><Link href='/blog'>Blog Grid</Link></li>
                <li><Link href='/blog-standard'>Blog Standard</Link></li>
                <li><Link href='/blog/revamp-your-business-with-expert-consulting'>Blog Details</Link></li>
            </ul>
            <a className={`mean-expand ${activeIcon("blog")}`} onClick={() => active("blog")}></a>
        </li> */}
        {/* <li className='menu-item-has-children'><Link href='#'>Contact</Link>
            <ul className='sub-menu' style={activeSubMenu("contact")}>
                <li><Link href='/contact'>Contact Style 01</Link></li>
                <li><Link href='/contact-two'>Contact Style 02</Link></li>
                <li><Link href='/contact-three'>Contact Style 03</Link></li>
                <li><Link href='/contact-four'>Contact Style 04</Link></li>
            </ul>
            <a className={`mean-expand ${activeIcon("contact")}`} onClick={() => active("contact")}></a>
        </li>       */}
    </ul>  
    </>
  );
};

export default ResponsiveMenu;