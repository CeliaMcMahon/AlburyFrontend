import IdeaList from "../../IdeaList/IdeaList";
import IntroSection from "../../IntroSection/IntroSection";

export default function Ideas() {
  return (
    <div className="flex flex-col w-full gap-4 p-4 px-16 my-5">
      <IntroSection textSize="sm">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia non autem
        incidunt atque accusantium sunt, odit culpa a rem quae? Quod culpa hic
        aperiam temporibus nobis libero, quibusdam magnam blanditiis?
      </IntroSection>
      <IdeaList />
    </div>
  );
}
