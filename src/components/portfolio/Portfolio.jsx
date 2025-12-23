import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/card-1.png";
import card2 from "../../assets/images/portfolio-images/card-2.png";
import card3 from "../../assets/images/portfolio-images/card-3.png";
import card4 from "../../assets/images/portfolio-images/card-4.png";
import card5 from "../../assets/images/portfolio-images/card-5.png";
import card6 from "../../assets/images/portfolio-images/card-6.png";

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


const Portfolio = () => {
  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title">Portfolio</p>

          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            A showcase of my recent projects, highlighting expertise in{" "}
            <span className="bg-highlight">UI/UX Design</span>,{" "}
            <span className="bg-highlight">Full-Stack Development</span> — built to deliver
            real business results.
          </p>
        </div>
      </div>

      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">
          {projectData.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>

      <div className="text-center">
        <a
          href="#projects"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          View More Projects
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
