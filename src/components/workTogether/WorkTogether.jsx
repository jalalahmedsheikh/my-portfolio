import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const WorkTogether = () => {
  return (
    <div className="py-25 max-w-169 mx-auto px-2">
      <div className="text-center">
        <p className="text-white md:font-semibold text-2xl sm:text-3xl md:text-5xl pb-8">
          Do you have a Project Idea? Let's discuss your project!
        </p>
        <p className="text-[#A5ACB5] text-xs sm:text-lg font-normal text-center pb-8">
          I'm always open to discussing new projects and creative ideas. Let's
          connect and build something amazing together.
        </p>
        <a
          className="btn text-white px-4 md:px-6.5 py-3 md:py-6 text-[12px] md:text-[16px]"
          target="blank"
          href="https://wa.me/923181570465?text=Hello%20there!"
          style={{ background: "#25D346" }}
        >
          <FontAwesomeIcon
            icon={faWhatsapp}
            size="xl"
            style={{ color: "#FFFFFF" }}
            className=""
          />
          Let's work Together
        </a>
      </div>
    </div>
  );
};

export default WorkTogether;
