import IdeaList from "../../IdeaList/IdeaList";
import IntroSection from "../../IntroSection/IntroSection";

export default function Ideas() {
  return (
    <div className="flex flex-col w-full gap-4 p-2 my-5 gap-y-10 md:p-4 md:px-16">
      <IntroSection textSize="sm">
        Welcome to the Council's Innovations Hub! This dynamic platform is
        designed for staff to engage and collaborate on shaping the future of
        our community. Here, you can explore a variety of innovative ideas, vote
        for your favourites, and leave comments to provide valuable feedback.
        Have a brilliant idea of your own? Submit it to the Innovations Hub and
        join your colleagues in driving positive change within our Council and
        its surroundings. Let's innovate together!
      </IntroSection>
      <IdeaList />
    </div>
  );
}
