import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Projects = ({ data }) => {
  return (
    <div className="max-w-106 rounded-lg outline-[#FFFFFF] hover:shadow-2xl duration-300 transition-all shadow-gray-300 border border-gray-200 bg-white">
      <img src={data?.image} alt={`${data?.title} image`} />

      <div className="p-4 xs:p-8">
        {/* Category */}
        <p className="text-gray-400 text-xs font-medium uppercase">
          {data?.category}
        </p>

        {/* Title */}
        <p className="text-gray-900 text-md xxs:text-lg font-semibold pt-1 mb-3">
          {data?.title}
        </p>

        {/* Description */}
        <p
          style={{ lineHeight: "20px" }}
          className="text-gray-600 text-xs xxs:text-[14px]"
        >
          {data?.description}
        </p>

        {/* Tech Stack */}
        {data?.tech && (
          <div className="flex flex-wrap gap-2 mt-4">
            {data.tech.map((item, index) => (
              <span
                key={index}
                className="text-[11px] xs:text-xs px-2 py-1 rounded bg-gray-100 text-gray-600"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        {/* Result */}
        {data?.result && (
          <p className="mt-4 text-xs xxs:text-[14px] text-gray-500">
            <span className="font-semibold text-gray-700">Result:</span>{" "}
            {data.result}
          </p>
        )}

        {/* CTA */}
        <a
          href={data?.link}
          className="btn hover:border-picto-primary hover:text-picto-primary bg-white text-sm xs:text-[16px] font-semibold hover:gap-3 xs:hover:gap-4 transition-all duration-300 mt-6 xs:py-5.75 px-6 max-sm:w-full"
        >
          View Case Study
          <span className="ms-1 xs:ms-3">
            <FontAwesomeIcon icon={faArrowRight} size="l" />
          </span>
        </a>
      </div>
    </div>
  );
};

export default Projects;
