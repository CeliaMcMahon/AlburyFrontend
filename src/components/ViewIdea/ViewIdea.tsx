import { ReactNode, useState } from "react";
import { EditIdeaContent } from "./EditIdeaContent";
import { ViewIdeaContent } from "./viewIdeaContent";
import IconButton from "../IconButton/IconButton";
import { PencilLineIcon, Save, Trash2, X as XIcon } from "lucide-react";
import Button from "../Button/Button";

export default function ViewIdea({
  isAdmin,
  //tbd comments
  comments,
  commentCount,
}: {
  isAdmin: boolean;
  comments?: ReactNode;
  commentCount?: number;
}) {
  const [isEditing, setIsEditing] = useState(false);

  const buttons = isEditing ? (
    <div className="flex  flex-row-reverse ">
      <IconButton
        buttonIcon={Trash2}
        title="Delete Idea"
        onClick={() => {
          setIsEditing((old) => !old);
        }}
      />
      <IconButton
        buttonIcon={Save}
        title="Save Changes"
        onClick={() => {
          setIsEditing((old) => !old);
        }}
      />
      <IconButton
        onClick={() => {}}
        buttonIcon={XIcon}
        title="Discard Changes"
      />
      {isAdmin && <Button onClick={() => {}}> Approve Idea</Button>}
    </div>
  ) : (
    <div className="flex  flex-row-reverse ">
      <IconButton onClick={() => {}} buttonIcon={Trash2} />
      <IconButton
        buttonIcon={PencilLineIcon}
        onClick={() => {
          setIsEditing((old) => !old);
        }}
      />
    </div>
  );

  const idea = {
    title: "Test Title",
    body: "Exposing new ways to evolve+ our design language green technology and climate change baseline the procedure and same page your department regroup i need to pee and then go to another meeting. Put it on the parking lot we need to make the new version clean and sexy, for killing it let's circle back to that, or you must be muted. Let's pressure test this low engagement we need to leverage our synergies, but strategic staircase, for don't over think it. Peel the onion quick win. Back-end of third quarter we need to touch base off-line before we fire the new ux experience we need distributors to evangelize the new line to local markets, nor cloud native container based, nail jelly to the hothouse wall time vampire.",
    benefit:
      "It's a simple lift and shift job tread it daily, nor keep it lean. Even dead cats bounce. Offline this discussion commitment to the cause , can you put it into a banner that is not alarming, but eye catching and not too giant, yet bench mark, or action item. The closest elephant is the most dangerous shelfware blue sky, or problem territories, nor we need to touch base off-line before we fire the new ux experience, nor root-and-branch review. Marketing, illustration it is all exactly as i said, but i don't like it game-plan, anti-pattern. That ipo will be a game-changer we need to aspirationalise our offerings are we in agreeance, and can we align on lunch orders, but dog and pony show. Optimize the fireball performance review high-level, and we are running out of runway. Rehydrate the team push back programmatically synergestic actionables goalposts, but back to the drawing-board, nor today shall be a cloudy day, thanks to blue sky thinking, we can now deploy our new ui to the cloud . If you could do that, that would be great staff engagement we need to touch base off-line before we fire the new ux experience, or old boys club, yet gain traction can we take this offline we need to have a Come to Jesus meeting with Phil about his attitude. I don't want to drain the whole swamp, i just want to shoot some alligators. Work marketing computer development html roi feedback team website. Single wringable neck run it up the flagpole, yet drive awareness to increase engagement, nor how much bandwidth do you have. I need to pee and then go to another meeting forcing function , yet 60% to 30% is a lot of persent, or prepare yourself to swim with the sharks throughput. Cloud native container based drop-dead date. Big picture this is our north star design let me know if you need me to crack any skulls, for where the metal hits the meat, and drill down we've got to manage that low hanging fruit.",
    upVotes: 0,
    downVotes: 0,
    assignee: "John Doe",
    date: "2022-01-01",
    toward2050: "Reduce carbon footprint",
    successPillars: "Increase use of renewable energy",
    impact: "Reduce greenhouse gas emissions",
    ProgressUpdates: null,
    InnovationMetric: null,
    KeyStakeholders: null,
    strategyAlignment: null,
  };

  return (
    <>
      {isEditing ? (
        <EditIdeaContent
          idea={idea}
          isAdmin={false}
          onInputChange={() => {}}
          buttons={buttons}
        />
      ) : (
        <ViewIdeaContent
          idea={idea}
          isAdmin={false}
          comments={comments}
          commentCount={commentCount}
          buttons={buttons}
        />
      )}
    </>
  );
}
