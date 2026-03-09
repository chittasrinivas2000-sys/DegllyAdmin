import { FaThumbsUp, FaUsers } from "react-icons/fa6";
import { FaFont, FaHandsHelping, FaQuestionCircle } from "react-icons/fa";
import { MdOutlineReviews } from "react-icons/md";
import { FaTasks } from "react-icons/fa";
import { RiQuillPenLine } from "react-icons/ri";
import { FaBriefcase } from "react-icons/fa";
import { FaInfoCircle } from "react-icons/fa";

export const sidebarMenu = [
  // {
  //   name: "Dashboard",
  //   icon: RiHomeGearLine,
  //   isHome: true,
  //   link: "/dashboard",
  // },
  {
    name: "About",
    icon: FaInfoCircle,
    isHome: true,
    link: "/about",
  },
  // {
  //   name: "Hero Text",
  //   icon: FaFont,
  //   isHome: true,
  //   link: "/hero-text",
  // },
  {
    name: "Testimonials",
    icon: MdOutlineReviews,
    isHome: true,
    link: "/testimonial",
  },
  {
    name: "Portfolio",
    icon: FaTasks,
    link: "/portfolio",
    isHome: true,
  },
  {
    name: "Blogs",
    icon: RiQuillPenLine,
    link: "/blogs",
    isHome: true,
  },
  {
    name: "Services",
    icon: FaBriefcase,
    link: "/services",
    isHome: true,
  },
  {
    name: "Faq",
    icon: FaQuestionCircle,
    link: "/faq",
    isHome: true,
  },
  {
    name: "Teams",
    icon: FaUsers,
    link: "/teams",
    isHome: true,
  },
  {
    name: "We Help",
    icon: FaHandsHelping,
    link: "/we-help",
    isHome: true,
  },
  {
    name: "Why Choose Us",
    icon: FaThumbsUp,
    link: "/why-choose-us",
    isHome: true,
  },
  {
    name: "Employee",
    icon: FaUsers,
    link: "/employees",
    isHome: true,
  },
];
