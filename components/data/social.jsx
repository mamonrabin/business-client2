import Link from 'next/link';
import React from 'react';

const Social = () => {
    return (
        <>
            <ul>
                <li><Link href="https://www.facebook.com/profile.php?id=61584650367467" target="_blank"><i className="fab fa-facebook-f"></i></Link></li>
                <li><Link href="https://x.com/mamon63413" target="_blank"><i className="fa-brands fa-x-twitter"></i></Link></li>
                {/* <li><Link href="https://www.behance.net" target="_blank"><i className="fab fa-behance"></i></Link></li> */}
                <li><Link href="https://www.linkedin.com/in/almamon/" target="_blank"><i className="fab fa-linkedin-in"></i></Link></li>
            </ul>            
        </>
    );
};

export default Social;