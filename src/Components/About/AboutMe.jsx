import React from "react";
import {
  Facebook,
  TwitterX,
  Linkedin,
  Instagram,
  Threads,
  Pinterest,
  Github,
} from "react-bootstrap-icons";
import Link from "next/link";
import Image from "next/image";

const contactInfo = [
  {
    id: 1,
    system: "Email",
    contact: "postbox6710@gmail.com",
    link: "mailto:postbox6710@gmail.com",
  },
  {
    id: 2,
    system: "Phone",
    contact: "+88 01712714334",
    link: "tel:+8801712714334",
  },
  {
    id: 3,
    system: "Address",
    contact: "Sirajganj, Bangladesh",
  },
  {
    id: 4,
    system: "Follow",
    socalContact: [
      {
        id: 1,
        link: "https://github.com/ashikuzzamanmoon",
        icon: <Github />,
      },
      {
        id: 2,
        link: "https://www.linkedin.com/in/ashikuzzaman-moon",
        icon: <Linkedin />,
      },
      {
        id: 3,
        link: "https://www.facebook.com/ashikmoon.official",
        icon: <Facebook />,
      },
      {
        id: 4,
        link: "https://www.instagram.com/ashikmoon.official",
        icon: <Instagram />,
      },
      {
        id: 5,
        link: "https://www.threads.net/@ashikmoon.official",
        icon: <Threads />,
      },
      {
        id: 6,
        link: "https://x.com/ashikmoon01",
        icon: <TwitterX />,
      },
      {
        id: 7,
        link: "https://www.pinterest.com/ashikmoon_official",
        icon: <Pinterest />,
      },
    ],
  },
];
const AboutMe = ({ isTabActive }) => {
  return (
    <div
      className={`w-full duration-700 ${
        isTabActive === "about"
          ? "z-10 opacity-100 translate-y-0"
          : "translate-y-20 -z-10 opacity-0 absolute  top-0 "
      } `}
    >
      <div className="bg-common_bg bg-center bg-no-repeat bg-cover rounded-[10px] overflow-hidden sm:p-[60px] py-[30px] px-[10px]">
        <div className="grid lg:grid-cols-[41%_auto] gap-6 lg:items-start align-items-center">
          <div>
            <div className="w-full" data-aos="zoom-in" data-aos-duration="250">
              <Image
                src="/img/about/personal-infothumb.png"
                alt="Personal info thumbnail"
                width={450}
                height={500}
                className="w-full h-auto rounded-lg object-cover"
              />
            </div>
          </div>
          <div>
            <div className="lg:pl-10 pl-0">
              <h2
                className="text-[42px] font-semibold text-clr_white mb-5"
                data-aos="fade-up"
                data-aos-duration="250"
              >
                Personal Info
              </h2>
              <p
                className="text-lg text-clr_pra mb-0"
                data-aos="fade-up"
                data-aos-duration="250"
              >
                As a Full-Stack Developer, I build dynamic web applications
                using the MERN stack, Next.js, and TypeScript. I focus on
                creating intuitive user interfaces and robust back-end systems
                to solve complex business problems and deliver high-value
                solutions.
              </p>
              <div className="mt-10">
                <div className="grid xl:grid-cols-2 lg:grid-cols-1 md:grid-cols-2 grid-cols-1 justify-between  gap-6">
                  {contactInfo.map(
                    ({ id, contact, socalContact, system, link }) => {
                      return (
                        <div key={id} className="" data-aos="zoom-in">
                          <div className="rounded-[10px] bg-[#1D1D1D] p-[35px] border border-[#1D1D1D] duration-500 hover:border-clr_base">
                            <div>
                              <span className="text-clr_pra fz-18 md:text-lg text-base mb-5 block">
                                {system}
                              </span>
                              {contact &&
                                (link ? (
                                  <Link
                                    href={link}
                                    target="_blank"
                                    className="text-xl text-clr_white break-all"
                                  >
                                    {contact}
                                  </Link>
                                ) : (
                                  <span className="text-xl text-clr_white break-all">
                                    {contact}
                                  </span>
                                ))}

                              {socalContact && (
                                <ul className="flex flex-wrap items-center xl:gap-4 gap-2 ">
                                  {socalContact.map((info) => (
                                    <li key={info.id}>
                                      <Link
                                        href={info.link}
                                        target="_blank"
                                        className="text-clr_white text-xl"
                                      >
                                        {info.icon}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
