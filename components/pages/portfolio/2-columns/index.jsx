"use client"
import SEO from "@/components/data/seo";
import HeaderOne from "@/components/layout/headers/header-one";
import BreadCrumb from "../../common/breadcrumb";
import FooterTwo from "@/components/layout/footers/footer-two";
import TwoColumns from "./two-columns";
import ScrollToTop from "../../common/scroll/scroll-to-top";

const PortfolioTowColumns = () => {
    return (
        <>
            <SEO pageTitle='Our Portfolio - Our Portfolio' />
            <HeaderOne />
            <BreadCrumb title="Our Portfolio" innerTitle="Our Portfolio" />
            <TwoColumns />        
            <div className='all-footer'>
                <FooterTwo />
            </div>    
            <ScrollToTop />      
        </>
    );
};

export default PortfolioTowColumns;