import { ReactElement } from "react";
import Shrug from "../../assets/images/shrug.png";

/**
 * ViewError component
 * Renders an error page.
 *
 * @param {Object} props - The component propeties.
 * @param {number} errorCode - The error code to display.
 * @returns {ReactElement} - The rendered error page.
 */
const ViewError = ({ errorCode }: { errorCode: number }): ReactElement => {
  return (
    //TODO: add URL to hyperlink when available
    //Two column layout that wraps to one when small
    <div className="flex flex-col lg:flex-row gap-10 justify-center lg:justify-start mt-10 mx-10 lg:mr-[10%]">
      <div className="flex flex-col gap-12 lg:max-w-[55%] ">
        <span className="text-5xl lg:text-7xl font-bold text-AlburyNavy">
          {`We Couldn't Find Your Page! (${errorCode} Error)`}
        </span>
        <span className="lg:mr-[20%] text-2xl text-AlburyNavy">
          It appears that you've lost your way either through an outdated link
          or a typo on the page you were trying to reach. Please feel free to
          return to our{" "}
          <a href="" className="text-blue-500 hover:underline">
            homepage
          </a>
          .
        </span>
      </div>
      <div className="flex-grow-0 flex justify-center lg:flex-col lg:justify-end h-full">
        <img src={Shrug} alt="Shrug" className="w-1/2 lg:w-3/4" />
      </div>
    </div>
  );
};

export default ViewError;
