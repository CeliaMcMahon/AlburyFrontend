import { ReactElement, ReactNode } from "react";
import Button from "../Button/Button";
import Text from "../Typography/Text";
import { useNavigate } from "react-router-dom";

/**
 * IntroSection component
 * Renders introduction text and an idea submission button
 *
 * @param {Object} props - The component properties.
 * @param {ReactNode} props.children - The introduction text.
 * @param {string} [props.textSize] - The size of the text. Possible values: "sm" and "lg". Default is "sm".
 * @returns {ReactElement} - The rendered introduction section.
 */
const IntroSection = ({
  children,
  textSize = "sm",
}: {
  children: ReactNode;
  textSize?: "sm" | "lg";
}): ReactElement => {
  //handleClick - Takes the user to the idea submission page
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/submitIdea");
  };

  //Define different sizes for the text
  const textSizeClasses = {
    sm: "text-base",
    lg: "text-lg",
  };

  return (
    <div className="flex flex-col items-center justify-center w-full gap-2 md:items-start md:flex-row md:gap-10">
      <div className={`${textSizeClasses[textSize]} md:pr-48 `}>
        <Text>{children}</Text>
      </div>
      <Button onClick={handleClick} className="min-w-56 ">
        Submit Your Idea
      </Button>
    </div>
  );
};

export default IntroSection;
