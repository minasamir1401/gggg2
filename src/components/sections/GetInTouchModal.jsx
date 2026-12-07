import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "emailjs-com";
import { Check, ChevronDown } from "lucide-react";
import DotButton from "../ui/DotButton";
import { useGetInTouchModal } from "../../context/GetInTouchContext";
import { contactInfo } from "../../data/portfolioContent";

const COUNTRY_CODES = [
  { iso: "EG", code: "+20", label: "Egypt (+20)" },
  { iso: "AE", code: "+971", label: "UAE (+971)" },
  { iso: "SA", code: "+966", label: "Saudi Arabia (+966)" },
  { iso: "US", code: "+1", label: "United States (+1)" },
  { iso: "GB", code: "+44", label: "United Kingdom (+44)" },
  { iso: "DE", code: "+49", label: "Germany (+49)" },
];

function CloseButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close"
      className="relative shrink-0 size-14 rounded-full overflow-hidden flex items-center justify-center cursor-pointer max-[1025px]:size-11 max-md:size-9 group"
    >
      <div className="absolute inset-0 w-full h-full bg-linear-to-r from-[#F16B0D] to-[#E61416]" />
      <span className="absolute h-0.5 z-[2] w-4 rounded-full bg-white rotate-45 max-md:w-3 group-hover:rotate-[225deg] duration-500 ease-in-out" />
      <span className="absolute h-0.5 z-[2] w-4 rounded-full bg-white -rotate-45 max-md:w-3 group-hover:rotate-[135deg] duration-500 ease-in-out" />
    </button>
  );
}

export default function GetInTouchModal() {
  const { isOpen, closeModal } = useGetInTouchModal();
  const formRef = useRef(null);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRY_CODES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [phoneInput, setPhoneInput] = useState("");
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current || sending) return;

    setSending(true);
    setStatusMessage(null);

    try {
      await emailjs.sendForm(
        contactInfo.emailjs.serviceId,
        contactInfo.emailjs.templateId,
        formRef.current,
        contactInfo.emailjs.publicKey
      );
      setStatusMessage({
        type: "success",
        text: "Message sent successfully. I will respond shortly.",
      });
      formRef.current.reset();
      setPhoneInput("");
    } catch {
      setStatusMessage({
        type: "error",
        text: "Could not send message automatically. Please email mina15g4y@gmail.com or message via WhatsApp.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="get-in-touch-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/65 backdrop-blur-md px-[4vw] max-md:px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[75vw] max-h-[85vh] overflow-y-auto rounded-[2vw] bg-white/5 backdrop-blur-lg border border-white/15 text-white p-[3vw] max-[1025px]:max-w-[88vw] max-[1025px]:p-8 max-md:max-w-full max-md:p-6 max-md:rounded-3xl"
          >
            <div className="absolute top-[2vw] right-[2vw] max-[1025px]:top-6 max-[1025px]:right-6 max-md:top-4 max-md:right-4">
              <CloseButton onClick={closeModal} />
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-[3vw] items-start max-[1025px]:grid-cols-1 max-[1025px]:gap-8 pt-[2vw]">
              <div className="flex flex-col justify-between gap-8">
                <div>
                  <h2
                    id="get-in-touch-modal-title"
                    className="text-[4.8vw] leading-[1.1] font-normal max-[1025px]:text-[6vw] max-md:text-[9vw]"
                  >
                    Get in Touch
                  </h2>
                  <p className="mt-[1vw] text-[1.1vw] text-white/80 max-[1025px]:text-[2.4vw] max-md:text-[4vw]">
                    Drop me a message
                  </p>
                </div>

                <div className="space-y-3 text-sm text-white/75 pt-4 max-[1025px]:pt-0">
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-white/45 mb-1">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-white hover:text-[#F16B0D] transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-white/45 mb-1">
                      WhatsApp / Phone
                    </span>
                    <a
                      href={contactInfo.socials.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#F16B0D] transition-colors"
                    >
                      {contactInfo.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="get-in-touch-form">
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name*"
                    className="w-full h-14 rounded-full bg-white/15 border border-white/15 px-6 text-sm text-white outline-none transition-colors focus:border-[#ff5f00]"
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email Address*"
                    className="w-full h-14 rounded-full bg-white/15 border border-white/15 px-6 text-sm text-white outline-none transition-colors focus:border-[#ff5f00]"
                  />

                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Subject*"
                    className="w-full h-14 rounded-full bg-white/15 border border-white/15 px-6 text-sm text-white outline-none transition-colors focus:border-[#ff5f00]"
                  />

                  <input
                    type="text"
                    name="message"
                    required
                    placeholder="Your Message*"
                    className="w-full h-14 rounded-full bg-white/15 border border-white/15 px-6 text-sm text-white outline-none transition-colors focus:border-[#ff5f00]"
                  />

                  <div className="relative flex items-center w-full h-14 rounded-full bg-white/15 border border-white/15 focus-within:border-[#ff5f00] transition-colors">
                    <div className="relative h-full">
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((o) => !o)}
                        className="flex h-full cursor-pointer items-center gap-1.5 pl-5 pr-3 text-sm text-white/90 hover:text-white transition-colors"
                      >
                        <span className="font-medium text-white/60">{selectedCountry.iso}</span>
                        <span>{selectedCountry.code}</span>
                        <ChevronDown size={14} className="text-white/60" />
                      </button>

                      {dropdownOpen && (
                        <div className="absolute left-0 bottom-full mb-2 w-48 rounded-2xl bg-[#161616] border border-white/15 shadow-2xl overflow-hidden z-30">
                          {COUNTRY_CODES.map((c) => (
                            <button
                              key={c.iso}
                              type="button"
                              onClick={() => {
                                setSelectedCountry(c);
                                setDropdownOpen(false);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm text-white/90 hover:bg-white/10 flex items-center justify-between cursor-pointer"
                            >
                              <span>{c.label}</span>
                              {selectedCountry.iso === c.iso && (
                                <Check size={14} className="text-[#F16B0D]" />
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <span className="h-5 w-px bg-white/25" />

                    <input
                      type="tel"
                      required
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="Phone Number*"
                      className="flex-1 h-full bg-transparent px-4 text-sm text-white outline-none"
                    />
                    <input
                      type="hidden"
                      name="phone"
                      value={`${selectedCountry.code} ${phoneInput}`.trim()}
                    />
                  </div>

                  {statusMessage && (
                    <p
                      className={`text-sm px-4 py-2 rounded-2xl ${
                        statusMessage.type === "success"
                          ? "bg-white/10 text-[#F16B0D]"
                          : "bg-red-500/15 text-red-300"
                      }`}
                    >
                      {statusMessage.text}
                    </p>
                  )}

                  <div className="pt-2">
                    <DotButton
                      asButton
                      type="submit"
                      disabled={sending}
                      btnText={sending ? "Sending..." : "Send"}
                      bgColor="#F16B0D"
                      textColor="#ffffff"
                      dotColor="#ffffff"
                      hoverTextColor="#111111"
                      textClassName="font-normal text-[1.15vw] max-[1025px]:text-[3vw] max-md:text-[4.2vw]"
                    />
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
