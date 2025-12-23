import Roles from "./Roles";
import card1 from "../../assets/images/portfolio-images/card-1.png";
import card2 from "../../assets/images/portfolio-images/card-2.png";
import card3 from "../../assets/images/portfolio-images/card-3.png";
import card4 from "../../assets/images/portfolio-images/card-4.png";
import card5 from "../../assets/images/portfolio-images/card-5.png";
import card6 from "../../assets/images/portfolio-images/card-6.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
const rolesData = [
  {
    id: 1,
    title: "UI / UX Design",
    description:
      "Designing user-centric interfaces and experiences with a focus on usability, accessibility, and engaging visual design. Includes wireframes, prototypes, and intuitive flows.",
    icon: "🎨", // optional, can replace with FontAwesome icons
  },
  {
    id: 2,
    title: "Full-Stack Development",
    description:
      "Building responsive, scalable, and high-performance web applications using modern technologies like React, Node.js, and databases, ensuring maintainability and seamless UX.",
    icon: "💻",
  },
  {
    id: 3,
    title: "Shopify Solutions",
    description:
      "Creating custom Shopify stores with optimized UI, smooth checkout flows, and advanced functionality to boost conversions and user engagement.",
    icon: "🛒",
  },
  {
    id: 4,
    title: "Ads & Branding",
    description:
      "Developing brand identity, marketing creatives, and ad campaigns that drive engagement and visibility across digital platforms.",
    icon: "📈",
  },
];

const projectData = [
  {
    id: 1,
    image: card1,
    category: "UI / UX DESIGN",
    title: "SaaS Analytics Dashboard",
    description:
      "A modern SaaS dashboard designed with a strong focus on usability, data clarity, and smooth user flows.",
    tech: ["Figma", "Design System", "UX Research"],
    result: "Improved usability and faster decision-making",
    link: "",
  },
  {
    id: 2,
    image: card2,
    category: "FULL-STACK DEVELOPMENT",
    title: "Business Management Web App",
    description:
      "A scalable full-stack web application built for managing operations with secure authentication and clean UI.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    result: "Streamlined internal workflows",
    link: "http://manufac.com/",
  },
  {
    id: 3,
    image: card3,
    category: "SHOPIFY DEVELOPMENT",
    title: "High-Converting Shopify Store",
    description:
      "Custom-designed Shopify store optimized for conversions, speed, and a seamless checkout experience.",
    tech: ["Shopify", "Liquid", "Custom UI", "Performance Optimization"],
    result: "Increased sales and reduced cart abandonment",
    link: "https://moringago.com.pk/",
  },
  {
    id: 4,
    image: card4,
    category: "ADS & BRANDING",
    title: "Brand Identity & Ad Campaigns",
    description:
      "Developed complete branding and ad creatives aligned with business goals and audience targeting.",
    tech: ["Brand Strategy", "Meta Ads", "Creative Design"],
    result: "Higher engagement and brand recognition",
    link: "",
  },
  {
    id: 5,
    image: card5,
    category: "UI / UX + DEVELOPMENT",
    title: "Conversion-Focused Landing Page",
    description:
      "Designed and developed a landing page focused on lead generation, speed, and user engagement.",
    tech: ["React", "Bootstrap", "UX Optimization"],
    result: "Improved conversion rate",
    link: "",
  },
  {
    id: 6,
    image: card6,
    category: "FULL-STACK + SHOPIFY",
    title: "Custom Shopify Storefront",
    description:
      "Built a custom Shopify storefront with advanced features and responsive, user-friendly design.",
    tech: ["Shopify", "Custom Frontend", "API Integrations"],
    result: "Enhanced user experience and scalability",
    link: "https://www.zapbasket.store/",
  },
];

const Profession = () => {
  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      {/* Left Section */}
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">What I Do?</p>

        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            I specialize in <span className="bg-highlight">UI/UX Design</span>,{" "}
            <span className="bg-highlight">Full-Stack Development</span>,{" "}
            <span className="bg-highlight">Shopify Solutions</span>, and{" "}
            <span className="bg-highlight">Ads & Branding</span>, delivering
            interfaces and applications that are both visually appealing and highly
            functional.
          </p>

          <p className="text-xs sm:text-lg font-normal text-gray-400">
            My approach combines <span className="bg-highlight">creativity</span> and{" "}
            <span className="bg-highlight">technical expertise</span> to build
            scalable, user-friendly, and conversion-focused digital solutions.
          </p>
        </div>

        <p className="text-center mt-5 lg:text-start">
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

      {/* Right Section: Roles / Services */}
      <div className="">
        {projectData.map((project, index) => (
          <Roles
            role={{
              title: project.category,
              description: project.description,
              icon: project.icon || "💻", // optional icon per category
            }}
            key={index}
          />
        ))}
      </div>
    </div>
  );
};

export default Profession;
