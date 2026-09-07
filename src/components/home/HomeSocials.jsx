import React from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaDribbble } from "react-icons/fa";

function HomeSocials() {
  const socials = [
    { icon: <FaLinkedin />, url: 'https://linkedin.com/in/mina-samir', label: 'LinkedIn Profile', id: 'linkedin-link' },
    { icon: <FaGithub />,   url: 'https://github.com/mina-samir',   label: 'GitHub Profile',   id: 'github-link' },
    { icon: <FaDribbble />, url: 'https://dribbble.com/mina-samir', label: 'Dribbble Profile', id: 'dribbble-link' },
  ];

  return (
    <div className='home-socials'>
      {socials.map((s) => (
        <motion.a
          whileHover={{ scale: 1.12, y: -5 }}
          key={s.id}
          id={s.id}
          href={s.url}
          target='_blank'
          rel="noopener noreferrer"
          aria-label={s.label}
        >
          {s.icon}
        </motion.a>
      ))}
    </div>
  )
}

export default HomeSocials