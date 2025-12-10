import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faGithub } from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <footer className="bg-oscuro h-[100px] mt-40 flex justify-center items-center flex-col p-4">
      <div className="flex gap-3">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faInstagram} size="2x" color="white" />
        </a>
        <a href="https://github.com" target="_blank" rel="noopener noresferrer">
          <FontAwesomeIcon icon={faGithub} size="2x" color="white" />
        </a>
      </div>
      <div className="text-white uppercase text-base font-bold">
        Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;


