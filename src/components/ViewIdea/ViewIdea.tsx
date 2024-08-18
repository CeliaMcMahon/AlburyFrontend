import { ReactNode, useState } from "react";
import { SubTitle, Title, Text } from "../Typography";

export default function ViewIdea({
  id,
  isAdmin,
  //tbd comments
  comments,
  commentCount,
}: {
  id: string;
  isAdmin: boolean;
  comments?: ReactNode;
  commentCount?: number;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const idea = {
    title: "Test Title",
    body: "Exposing new ways to evolve our design language green technology and climate change baseline the procedure and samepage your department regroup i need to pee and then go to another meeting. Put it on the parking lot we need to make the new version clean and sexy, for killing it let's circle back to that, or you must be muted. Let's pressure test this low engagement we need to leverage our synergies, but strategic staircase, for don't over think it. Peel the onion quick win. Back-end of third quarter we need to touch base off-line before we fire the new ux experience we need distributors to evangelize the new line to local markets, nor cloud native container based, nail jelly to the hothouse wall time vampire.",
    benefit:
      "It's a simple lift and shift job tread it daily, nor keep it lean. Even dead cats bounce. Offline this discussion commitment to the cause , can you put it into a banner that is not alarming, but eye catching and not too giant, yet bench mark, or action item. The closest elephant is the most dangerous shelfware blue sky, or problem territories, nor we need to touch base off-line before we fire the new ux experience, nor root-and-branch review. Marketing, illustration it is all exactly as i said, but i don't like it game-plan, anti-pattern. That ipo will be a game-changer we need to aspirationalise our offerings are we in agreeance, and can we align on lunch orders, but dog and pony show. Optimize the fireball performance review high-level, and we are running out of runway. Rehydrate the team push back programmatically synergestic actionables goalposts, but back to the drawing-board, nor today shall be a cloudy day, thanks to blue sky thinking, we can now deploy our new ui to the cloud . If you could do that, that would be great staff engagement we need to touch base off-line before we fire the new ux experience, or old boys club, yet gain traction can we take this offline we need to have a Come to Jesus meeting with Phil about his attitude. I don't want to drain the whole swamp, i just want to shoot some alligators. Work marketing computer development html roi feedback team website. Single wringable neck run it up the flagpole, yet drive awareness to increase engagement, nor how much bandwidth do you have. I need to pee and then go to another meeting forcing function , yet 60% to 30% is a lot of persent, or prepare yourself to swim with the sharks throughput. Cloud native container based drop-dead date. Big picture this is our north star design let me know if you need me to crack any skulls, for where the metal hits the meat, and drill down we've got to manage that low hanging fruit.",
    upvotes: 0,
    downVotes: 0,
    assignee: "John Doe",
    date: "2022-01-01",
    toward2050: "Reduce carbon footprint",
    successPillars: "Increase use of renewable energy",
    impact: "Reduce greenhouse gas emissions",
  };

  const { mainColumnContent, blueDrawerContent } = isEditing
    ? EditIdeaContent({ idea, isAdmin })
    : ViewIdeaContent({ idea, isAdmin });

  return (
    <ViewIdeaLayout
      blueDrawerContent={blueDrawerContent}
      mainColumnContent={mainColumnContent}
      comments={comments}
      commentCount={commentCount}
    />
  );
}

function ViewIdeaLayout({
  blueDrawerContent,
  mainColumnContent,
  comments,
  commentCount,
}: {
  blueDrawerContent: ReactNode;
  mainColumnContent: ReactNode;
  comments?: ReactNode;
  commentCount?: number;
}) {
  // simple two column layout wraps to 1 when small
  return (
    <div className="flex-col flex">
      <div className="flex  flex-col grid-cols-1 md:grid md:gap-x-14 md:grid-cols-[1fr_350px]">
        <div className="col-span-1 p-10 flex flex-col gap-2">
          {mainColumnContent}
          {comments && commentCount && <Title>Comments({commentCount})</Title>}
          {comments}
        </div>
        <div className="col-span-1 bg-AlburyAqua min-h-screen flex-col flex  gap-12 p-10">
          {blueDrawerContent}
        </div>
      </div>
    </div>
  );
}

//!todo: when types are added swap out for IDEA
function ViewIdeaContent({ idea }: { idea: any; isAdmin: boolean }) {
  return {
    mainColumnContent: (
      <div className="flex flex-col gap-2">
        <Title>{idea.title}</Title>
        <div className="resize-y  max-h-1/4 whitespace-pre-wrap">
          {idea.body}
        </div>
        <Title>Benefit</Title>
        <div className="resize-y max-h-1/4 whitespace-pre-wrap">
          {idea.benefit}
        </div>
      </div>
    ),
    _blueDrawerContent: (
      <>
     
          <div className="flex flex-col gap-1">
            <SubTitle>Posted By</SubTitle>
            <Text>{idea.assignee}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Posted on</SubTitle>
            <Text>{idea.date}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Toward 2050</SubTitle>
            <Text>{idea.toward2050}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Success Pillars</SubTitle>
            <Text>{idea.successPillars}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Impact</SubTitle>
            <Text>{idea.impact}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Cluster (Ideator)</SubTitle>
            <Text>{idea.cluster}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Current State</SubTitle>
            <Text>{idea.stage}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Type Of Innovation</SubTitle>
            <Text>{idea.innovationType}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Cluster (Assigned)</SubTitle>
            <Text>{idea.assignedCluster}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Innovation Score</SubTitle>
            <Text>{idea.innovationScore}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Generated Score</SubTitle>
            <Text>{idea.generatedScore}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>PanelDate</SubTitle>
            <Text>{idea.panelDate}</Text>
          </div>

          <div className="flex flex-col gap-1">
            <SubTitle>Approved By</SubTitle>
            <Text>{idea.approver}</Text>
          </div>
          <div className="flex flex-col gap-1">
            <SubTitle>Approval Date</SubTitle>
            <Text>{idea.approvalDate}</Text>
          </div>
      </>
    ),
    get blueDrawerContent() {
      return this._blueDrawerContent;
    },
    set blueDrawerContent(value) {
      this._blueDrawerContent = value;
    },
  };
}

//!todo: when types are added swap out for IDEA
function EditIdeaContent({ idea }: { idea: any; isAdmin: boolean }) {
  return {
    mainColumnContent: <div>Edit Idea</div>,
    blueDrawerContent: <div>Edit Idea</div>,
  };
}
