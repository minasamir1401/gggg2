import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub, FaLinkedinIn, FaDribbble, FaWhatsapp } from "react-icons/fa";
import BrandWordmark from "../ui/BrandWordmark";
import DotButton from "../ui/DotButton";
import { useGetInTouchModal } from "../../context/GetInTouchContext";
import { contactInfo } from "../../data/portfolioContent";

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_ITEMS = [
  { label: "GitHub", href: contactInfo.socials.github, icon: FaGithub },
  { label: "LinkedIn", href: contactInfo.socials.linkedin, icon: FaLinkedinIn },
  { label: "WhatsApp", href: contactInfo.socials.whatsapp, icon: FaWhatsapp },
  { label: "Dribbble", href: contactInfo.socials.dribbble, icon: FaDribbble },
];

export default function FooterSection() {
  const footerRef = useRef(null);
  const cardRef = useRef(null);
  const { openModal } = useGetInTouchModal();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(cardRef.current, { opacity: 1, yPercent: 0 });
      return undefined;
    }
    if (window.innerWidth <= 1025) return undefined;

    const tween = gsap.fromTo(
      cardRef.current,
      { yPercent: 20 },
      {
        yPercent: 0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 60%",
          end: "bottom bottom",
          scrub: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative overflow-hidden bg-[#070707] px-[4vw] pt-[10vw] max-[1025px]:px-[5vw] max-md:pt-[20vw]"
    >
      {/* Fiery atmospheric bottom radial glow matching the Elena Voss footer backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-10%] right-[-10%] h-[520px] max-md:h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 70% 85%, #F16B0D 0%, #D8470A 32%, #B01205 56%, rgba(122, 28, 8, 0.35) 75%, rgba(7, 7, 7, 0) 100%)",
          filter: "blur(55px)",
        }}
      />

      <div className="relative z-[1]">
        <div
          ref={cardRef}
          className="rounded-4xl bg-black/5 border border-white/30 backdrop-blur-2xl px-12 py-12 flex flex-col gap-20 justify-between max-[1025px]:flex-col max-[1025px]:items-center max-[1025px]:gap-10 max-[1025px]:px-8 max-[1025px]:py-12 max-md:px-6 max-md:gap-8"
        >
          <div className="flex justify-between items-start gap-24 max-[1025px]:gap-10 max-md:gap-12 max-[1025px]:flex-col-reverse max-[1025px]:items-center">
            <BrandWordmark className="w-[22vw] max-[1025px]:w-[34vw] max-md:w-[46vw]" />

            <div className="flex flex-col gap-[2vw] items-end max-[1025px]:items-center max-[1025px]:text-center max-md:gap-[7vw]">
              <p className="text-[3.4vw] text-end w-[75%] leading-[1.15] text-white max-[1025px]:text-[5vw] max-[1025px]:w-full max-[1025px]:text-center max-md:text-[7.5vw]">
                Ready to Bring Your Vision to Life?
              </p>

              <DotButton
                btnText="Get in Touch"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  openModal();
                }}
                textClassName="font-normal text-[1.15vw] max-[1025px]:text-[3vw] max-md:text-[4.2vw]"
                bgColor="#ffffff"
                dotColor="#070707"
                hoverTextColor="#ffffff"
                textColor="#111111"
              />
            </div>
          </div>

          <div className="flex w-full items-end justify-between gap-36 h-auto max-[1025px]:w-full max-[1025px]:items-center max-[1025px]:text-center max-[1025px]:gap-10 max-md:gap-10 max-[1025px]:flex-col">
            <div className="w-fit text-white">
              <h6 className="uppercase mb-5 text-[1.25vw] max-[1025px]:text-[2.4vw] max-md:text-[4vw] tracking-wider">
                Reach Out
              </h6>
              <ul className="space-y-2 text-[1.25vw] max-[1025px]:text-[2.4vw] max-md:text-[4vw]">
                <li className="under-multi-parent">
                  <a href={contactInfo.phoneHref} className="under-multi text-white">
                    {contactInfo.phoneDisplay}
                  </a>
                </li>
                <li className="under-multi-parent">
                  <a href={`mailto:${contactInfo.email}`} className="under-multi text-white">
                    {contactInfo.email}
                  </a>
                </li>
                <li className="under-multi-parent">
                  <a
                    href={contactInfo.cvUrl}
                    download="Mina Samir CV.pdf"
                    className="under-multi text-white/85"
                  >
                    Download CV (PDF)
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-between h-fit">
              <ul className="flex gap-4">
                {SOCIAL_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label} className="group">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="rounded-full relative block p-3 border border-white/30 overflow-hidden bg-white/5 transition-all duration-300 ease-in-out group-hover:scale-[0.95] text-white group-hover:text-[#070707]"
                      >
                        <div className="w-5 h-5 flex items-center justify-center relative z-[1]">
                          <Icon size={18} />
                        </div>
                        <div className="w-full h-full absolute inset-0 origin-center scale-0 group-hover:scale-100 bg-white rounded-full duration-300 ease-in-out z-0" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex justify-between py-8 pt-12 text-lg text-white max-md:flex-col max-md:gap-2 max-md:text-sm max-md:text-center max-md:py-6 max-md:pt-8">
          <p>Copyright &copy; Mina Samir {new Date().getFullYear()}</p>
          <p className="text-white/90">Full-Stack Architect &amp; Automation Engineer</p>
        </div>
      </div>
    </footer>
  );
}
