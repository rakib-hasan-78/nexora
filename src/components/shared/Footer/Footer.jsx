import React from 'react';
import CTA from './../../basic/CTA/CTA';
import FooterLinks from './../../basic/FooterLinks/FooterLinks';
import Copyright from './../../basic/Copyright/Copyright';
import FooterLargeImage from './../../basic/FooterLargeImage/FooterLargeImage';
import useConfigLayout from '../../../CustomHooks/useConfigLayout/useConfigLayout';



const Footer = () => {
  const {isGetConfig} = useConfigLayout();
  const isCta = isGetConfig('isCta');
  const isFooterLinks = isGetConfig('isFooterLinks');
  const isBorder = isGetConfig('isBorder');
    return (
        
        <div className='w-full bg-linear-to-tl from-zinc-800 via-gray-700 to-slate-800 pt-6 [clip-path:polygon(0_0,100%_6%,100%_100%,0_100%)]'>
        {
        isCta &&
        <section className='3xs:w-11/12 lg:w-9/12 mx-auto'>
        
        <CTA />
       
        </section>
        }
        {
        isFooterLinks &&
        <section className='3xs:w-full lg:w-9/12 mx-auto'>
        <FooterLinks />
        </section>
        }
        {
        isBorder &&
        <section className='w-9/12 mx-auto border-t rounded-full border-slate-500/70'>
        </section>
        }
        <section className='w-9/12 mx-auto'>
            <Copyright />
        </section>
        <section className='w-9/12 mx-auto'>
          <div>
            <FooterLargeImage />
          </div>  
        </section>
            
        </div>
    );
};

export default Footer;