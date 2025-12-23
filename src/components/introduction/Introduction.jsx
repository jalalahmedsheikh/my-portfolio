import person from "../../../public/MyPics/Picsart_25-07-24_14-19-06-061.jpg";
import "./introduction.css";
import InformationSummary from "./InformationSummary";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

// Information summary data
const informationSummaryData = [
  {
    id: 1,
    title: "Experience",
    description: "04 Y.",
  },
  {
    id: 2,
    title: "Projects Completed",
    description: "25+",
  },
  {
    id: 3,
    title: "Happy Clients",
    description: "20+",
  },
];

const Introduction = () => {
  return (
    <div
      className="flex max-lg:flex-col-reverse sm:justify-between pt-10 lg:pt-31.5 lg:mb-27.5 max-xl:gap-2 p-2 max-xxl:px-4"
      id="introduction"
    >
      <div className="w-full flex flex-col justify-between max-lg:text-center">
        <div className="pt-13 me-31.5 w-full lg:w-auto transition-all duration-500">
          <p className="text-3xl xxs:text-4xl sm:max-xl:text-5xl xl:text-6xl font-semibold w-full">
            Hello, I’m
            <span className="text-nowrap shrink-0 inline-block w-full">
              JALAL AHMED SHEIKH
            </span>
          </p>
          <p className="text-xs xxs:text-lg lg:text-[18px] my-6">
            I'm a Freelance <span className="bg-highlight">Full-Stack Developer</span>,{" "}
            <span className="bg-highlight">UI/UX Designer</span> and{" "}
            <span className="bg-highlight">Shopify Expert</span> based in{" "}
            <span className="bg-highlight">Karachi, Pakistan</span>. I specialize in{" "}
            <span className="bg-highlight">Ads, Branding</span> and turning ideas into{" "}
            <span className="bg-highlight">digital success</span> through clean code,
            creative design, and performance-focused solutions.
          </p>

          <p className="text-center lg:text-start">
            <a
              className="btn-primary btn btn-xs xxs:btn-lg text-white"
              href="mailto:jalalahmadsheikh@gmail.com"
            >
              <FontAwesomeIcon
                icon={faEnvelope}
                size="xl"
                style={{ color: "#FFFFFF" }}
                className=""
              />
              Say Hello!
            </a>
            <a
              className="ms-5 btn btn-xs xxs:btn-lg text-white"
              href="https://wa.me/923181570465?text=Hello%20there!"
              style={{ background: "#25D346" }}
            >
              <FontAwesomeIcon
                icon={faWhatsapp}
                size="xl"
                style={{ color: "#FFFFFF" }}
                className=""
              />
              WhatsApp
            </a>
          </p>
        </div>
        <div className="mx-auto lg:mx-0 relative">
          <div className="grid max-xxs:grid-flow-col grid-cols-3 w-fit mt-10 gap-1">
            {informationSummaryData.map((item) => (
              <InformationSummary key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
      <div
        className={`max-w-134 w-full h-full max-lg:mx-auto aspect-[536/636] relative`}
      >
        <img
          className={`shadow-2xl shadow-gray-200 w-full h-full absolute bottom-0 object-cover bg-white rounded-3xl`}
          src={person}
          alt="person"
        />
      </div>
    </div>
  );
};

export default Introduction;
