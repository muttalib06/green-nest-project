import React from "react";
import { FaFacebook, FaInstagram, FaPinterest,} from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
   <div className="bg-[#ffffff] mt-10 ">
         <div className="flex-col md:flex-row flex justify-around pl-8 md:pl-0 space-y-8 md:space-y-0 items-start py-30 ">
      <div className="space-y-4">
        <h3 className="text-[.9rem] text-[#text-[#313232]">COMPANY</h3>
        <ul className="text-[.8rem] space-y-4 text-gray-500">
          <li>
            <a href="">About</a>
          </li>
          <li>
            <a href="">Careers</a>
          </li>
          <li>
            <a href="">Press</a>
          </li>
          <li>
            <a href="">Corporate Orders</a>
          </li>
          <li>
            <a href="">Refer a Friends</a>
          </li>
          <li>
            <a href="">Our Guarantee</a>
          </li>
        </ul>
      </div>
      <div className="space-y-4">
        <h3 className="text-[.9rem] text-[#text-[#313232]">SUPPORT</h3>
        <ul className="text-[.8rem] space-y-4 text-gray-500">
          <li>
            <a href="">Help + FAQs</a>
          </li>
          <li>
            <a href="">Track your Order</a>
          </li>
          <li>
            <a href="">Shipping</a>
          </li>
          <li>
            <a href="">Corporate Orders</a>
          </li>
          <li>
            <a href="">Returns</a>
          </li>
          <li>
            <a href="">Contact support</a>
          </li>
        </ul>
      </div>
      <div className="space-y-4">
        <h3 className="text-[.9rem]  text-[#text-[#313232]">PLANT QUESTIONS</h3>
        <ul className="text-[.8rem] space-y-4 text-gray-500">
          <li>
            <a href="">Plant Care Tips</a>
          </li>
          <li>
            <a href="">Plant Life Blog</a>
          </li>
          <li>
            <a href="">Vera Plant Care App</a>
          </li>
          <li>
            <a href="">Corporate Orders</a>
          </li>
          <li>
            <a href="">Meet Plant Mom</a>
          </li>
          <li>
            <a href="">Contact support</a>
          </li>
        </ul>
      </div>
      <div className="space-y-8">
        <h3 className="text-[.9rem]  text-[#313232]">Stay IN THE LOOP</h3>
        <p  className="text-[.8rem] text-gray-500">
          Stay in the loop with special offers,plant parenting tips and more
        </p>
        <div className="flex justify-between mr-3 md:mr-0">
                <input  className="text-[.8rem] border-b mr-5 md:mr-0 focus:outline-none focus:border-b  w-full text-gray-500" type="email" placeholder="Enter Your Email" />
                <MdEmail></MdEmail>

        </div>
        <ul className="flex gap-5">
          <li>
            <a href="">
              <FaFacebook></FaFacebook>
            </a>
          </li>
          <li>
            <a href="">
              <FaInstagram></FaInstagram>
            </a>
          </li>

          <li>
            <a href="">
              <FaPinterest></FaPinterest>
            </a>
          </li>
        </ul>
      </div>
    </div>
     <div className="border-t border-gray-200 text-center py-5">
        <p className="text-[.8rem]  text-gray-500">© 2025 GreenNest. All rights reserved.</p>
     </div>
   </div>
  );
};

export default Footer;
