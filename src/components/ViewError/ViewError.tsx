import { ReactElement } from "react";
import Shrug from "../../assets/images/shrug.png";
import { useParams } from "react-router-dom";

/**
 * ViewError component
 * Renders an error page.
 *
 * @param {Object} props - The component propeties.
 * @returns {ReactElement} - The rendered error page.
 */
const ViewError = ({ errorCode }: { errorCode?: string }): ReactElement => {
  // get error code from urk
  const params = useParams();
  if (!errorCode) {
    errorCode = params.errorCode;
  }

  return (
    //Two column layout that wraps to one when small
    <div className="flex flex-col lg:flex-row gap-10 justify-center lg:justify-start mt-10 mx-10 lg:mr-[10%]">
      <div className="flex flex-col gap-12 lg:max-w-[55%] ">
        <span className="text-5xl font-bold lg:text-7xl text-AlburyNavy">
          We Couldn't Find Your Page!
        </span>
        {errorCode === "404" ? (
          <span className="lg:mr-[20%] text-2xl text-AlburyNavy">
            It appears that you've lost your way either through an outdated link
            or a typo on the page you were trying to reach. Please feel free to
            return to our{" "}
            <a href="/" className="text-blue-500 hover:underline">
              homepage
            </a>
            .
          </span>
        ) : (
          <span className="lg:mr-[20%] text-2xl text-AlburyNavy">
            An error has occurred. Please contact the support team or try return
            to our{" "}
            <a href="/" className="text-blue-500 hover:underline">
              homepage
            </a>
            .
            <br/><br/>
            {`Error Details: ${errorCode}`}
          </span>
        )}
      </div>
      <div className="flex justify-center flex-grow-0 h-full lg:flex-col lg:justify-end">
        <img src={Shrug} alt="Shrug" className="w-1/2 lg:w-3/4" />
      </div>
    </div>
  );
};

export default ViewError;
