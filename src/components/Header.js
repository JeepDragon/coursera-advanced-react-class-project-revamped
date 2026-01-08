import React, { Children, useEffect, useRef, useState, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { fab } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faGithub,
  faLinkedin,
  faMedium,
  faStackOverflow,
} from "@fortawesome/free-brands-svg-icons";
import { Box, HStack } from "@chakra-ui/react";

const socials = [
  {
    icon: faEnvelope,
    url: "mailto: hello@example.com",
  },
  {
    icon: faGithub,
    url: "https://github.com",
  },
  {
    icon: faLinkedin,
    url: "https://www.linkedin.com",
  },
  {
    icon: faMedium,
    url: "https://medium.com",
  },
  {
    icon: faStackOverflow,
    url: "https://stackoverflow.com",
  },
];

const Header = () => {
  const scrollRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);
  const [translateYValue, setTranslateYValue] = useState("translateY(0)");

  const handleClick = (e, anchor) => {
    const id = `${anchor}-section`;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleScroll = useCallback(() => {
      const position = window.pageYOffset;
      setTranslateYValue(scrollY > position ? "translateY(0)" : "translateY(-100%)");
      setScrollY(position);
  }, [scrollY, translateYValue]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    }
  }, [scrollY, translateYValue, handleScroll]);

  return (
    <Box
      ref={scrollRef}
      position="fixed"
      top={0}
      left={0}
      right={0}
      translate="auto"
      transitionProperty="transform"
      transitionDuration=".3s"
      transitionTimingFunction="ease-in-out"
      backgroundColor="#18181b"
      transform={translateYValue}
    >
      <Box color="white" maxWidth="1280px" margin="0 auto">
        <HStack
          px={16}
          py={4}
          justifyContent="space-between"
          alignItems="center"
        >
          <nav>
            <HStack spacing={8}>
              {
                socials.map((social) => {
                  return (
                    <a key={social.url} href={social.url} target="_blank" rel="noopener noreferrer">
                      <FontAwesomeIcon key={social.url} icon={social.icon} size="2x" />
                    </a>
                  )
                })
              }
            </HStack>
          </nav>
          <nav>
            <HStack spacing={8}>
              <a id="projects" href="#projects" onClick={(event) => handleClick(event, 'projects')}>Projects</a>
              <a id="contactme" href="#contact-me" onClick={(event) => handleClick(event, 'contactme')}>Contact Me</a>
            </HStack>
          </nav>
        </HStack>
      </Box>
    </Box>
  );
};
export default Header;
