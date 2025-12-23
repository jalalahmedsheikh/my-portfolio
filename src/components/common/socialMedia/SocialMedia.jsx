import {
  faBehance,
  faDribbble,
  faFacebookF,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const socialIcons = [
  { icon: faFacebookF, link: "https://www.facebook.com/share/17ifjeFYyq/" },
  { icon: faInstagram, link: "https://www.instagram.com/jalalahmed.sheikh?igsh=ZWw5b3ZqcWE3eHhl" },
  { icon: faLinkedin, link: "https://www.linkedin.com/in/jalal-ahmed-1932b8368?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
];

const SocialMedia = () => {
  return socialIcons.map((item, index) => (
    <a
      href={item.link}
      className={`text-picto-primary hover:bg-picto-primary p-2 pt-3 xs:p-2.5 xs:pt-3.75 sm:pt-4 md:pt-5 sm:p-3 md:p-3.75 hover:text-white rounded-md`}
      key={index}
    >
      <FontAwesomeIcon
        icon={item.icon}
        className={`text-xl w-4.5 aspect-square`}
      />
    </a>
  ));
};

export default SocialMedia;
