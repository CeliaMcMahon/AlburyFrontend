import { ReactElement } from "react";
import Button from "../Button/Button";
import Text from "../Typography/Text";

/**
 * IntroSection component
 * Renders introduction text and an idea submission button
 *
 * @param {Object} props - The component properties.
 * @param {string} props.children - The introduction text.
 */
const IntroSection = ({ children }: { children: string }): ReactElement => {
  //handleClick - Takes the user to the idea submission page
  const handleClick = () => {
    //implement when idea page exists
  };

  return (
    <div className="flex items-start w-full">
      <div className="pr-48">
        <Text>{children}</Text>
      </div>
      <Button onClick={handleClick} className="min-w-56 ">
        Submit Your Idea
      </Button>
    </div>
  );
};

export default IntroSection;
