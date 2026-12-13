
import {
  BiLogoGithub,
  BiLogoInstagramAlt,
  BiLogoLinkedin,
} from "react-icons/bi";

const socials = [
  {
    name: "GitHub",
    icon: <BiLogoGithub />,
    path: "https://github.com/GabrielNicolasAcevedo",
  },
  {
    name: "Instagram",
    icon: <BiLogoInstagramAlt />,
    path: "https://www.instagram.com/gabriel.acevedo.dev",
  },
  {
    name: "LinkedIn",
    icon: <BiLogoLinkedin />,
    path: "https://www.linkedin.com/in/gabriel-acevedo/",
  },
];

const Socials = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map((item) => (
        <a
          key={item.name}
          href={item.path}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit my ${item.name} profile`}
          title={item.name}
          className={iconStyles}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};

export default Socials;
