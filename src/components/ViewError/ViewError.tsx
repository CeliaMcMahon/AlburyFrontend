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
    //add URL to hyperlink when available
    <div className="flex items-start justify-center p-36">
      <div className="flex flex-col space-y-12 pr-96 w-3/4">
        <span className={"text-8xl font-bold text-AlburyNavy"}>
          {`We Couldn't Find Your Page! (${errorCode} Error)`}
        </span>
        <span className={"text-4xl text-AlburyNavy"}>
          It appears that you've lost your way either through an outdated link
          or a typo on the page you were trying to reach. Please feel free to
          return to our{" "}
          <a href="" className="text-blue-500 hover:underline">
            homepage
          </a>
          .
        </span>
      </div>
      <div className="flex-shrink-0 w-1/4 pr-24">
        <img src={Shrug} alt="Shrug" className=""></img>
      </div>
    </div>
  );
};

export default ViewError;
