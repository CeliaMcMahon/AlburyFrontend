import { ReactNode, useState } from "react";
import { EditIdeaContent } from "./EditIdeaContent/EditIdeaContent";
import { ViewIdeaContent } from "./ViewIdeaContent/viewIdeaContent";
import IconButton from "../IconButton/IconButton";
import { PencilLineIcon, Save, Trash2, X as XIcon } from "lucide-react";
import Modal from "../Modal/Modal";
import { useNavigate } from "react-router-dom";

export default function ViewIdea({
  isAdmin,
  comments,
  commentCount,
}: {
  isAdmin: boolean;
  comments?: ReactNode;
  commentCount?: number;
}) {
  const [isEditing, setIsEditing] = useState(false);
  //Todo replace when backend in place with useIdea(id);
  const idea = {
    id: "",
    name: "My Idea",
    description:
      "Lorem ipsum odor amet, consectetuer adipiscing elit. In at mollis efficitur nunc non primis litora. Inceptos morbi inceptos tempor a iaculis leo dui. Lacinia duis neque in hac nec himenaeos habitasse? Tincidunt curabitur torquent congue convallis ultrices adipiscing. Faucibus feugiat habitasse egestas gravida; per mattis scelerisque platea. Interdum vivamus dapibus tellus non, semper conubia ultricies ornare. Nisi magnis pretium mus enim curae vivamus rutrum ridiculus.\r\n\r\nAptent pulvinar parturient fames habitant mauris curae egestas sapien turpis. Integer tristique fusce dolor congue commodo quam suspendisse nisi. Primis potenti diam nostra suscipit vitae inceptos commodo. Vestibulum odio ultrices risus nunc porttitor ligula; tincidunt hac sagittis. Dolor praesent nam dolor massa nulla posuere dolor. Et nisi cras est tellus, eu nullam.\r\n\r\nAuctor massa enim eleifend dictum, sagittis proin euismod rutrum. Sed scelerisque litora eget vehicula velit a, ligula cubilia dapibus. Morbi blandit hac risus maximus; libero vel tellus. Tempus quis molestie nullam; quisque libero lectus. Venenatis bibendum interdum tellus sapien nunc cras torquent varius. Suspendisse quisque consectetur leo eros euismod scelerisque inceptos! Adipiscing purus vitae nulla class volutpat ac. Vehicula tellus sodales pharetra pretium curabitur, ante sed curabitur. Nec egestas commodo turpis ultrices fermentum.\r\n\r\n",
    benefit:
      "Lorem ipsum odor amet, consectetuer adipiscing elit. Mus vestibulum dui felis vulputate tortor. Dis quis bibendum scelerisque ultrices quam litora. Egestas nulla ridiculus inceptos nibh mollis eleifend imperdiet fringilla. Facilisi diam praesent nisl porta nulla accumsan luctus turpis. Tempor quam interdum integer egestas urna montes nulla. Enim aptent facilisi duis vitae fames nec. Leo sit egestas vitae adipiscing ornare sollicitudin. Montes enim duis feugiat dictum penatibus eleifend malesuada orci. Nunc volutpat gravida suscipit ultricies vitae habitant?",
    progressUpdate:
      "Lorem ipsum odor amet, consectetuer adipiscing elit. Mus vestibulum dui felis vulputate tortor. Dis quis bibendum scelerisque ultrices quam litora. Egestas nulla ridiculus inceptos nibh mollis eleifend imperdiet fringilla. Facilisi diam praesent nisl porta nulla accumsan luctus turpis. Tempor quam interdum integer egestas urna montes nulla. Enim aptent facilisi duis vitae fames nec. Leo sit egestas vitae adipiscing ornare sollicitudin. Montes enim duis feugiat dictum penatibus eleifend malesuada orci. Nunc volutpat gravida suscipit ultricies vitae habitant?",
    innovationMetric:
      "Lorem ipsum odor amet, consectetuer adipiscing elit. Mus vestibulum dui felis vulputate tortor. Dis quis bibendum scelerisque ultrices quam litora. Egestas nulla ridiculus inceptos nibh mollis eleifend imperdiet fringilla. Facilisi diam praesent nisl porta nulla accumsan luctus turpis. Tempor quam interdum integer egestas urna montes nulla. Enim aptent facilisi duis vitae fames nec. Leo sit egestas vitae adipiscing ornare sollicitudin. Montes enim duis feugiat dictum penatibus eleifend malesuada orci. Nunc volutpat gravida suscipit ultricies vitae habitant?",
    keyStakeholders:
      "Lorem ipsum odor amet, consectetuer adipiscing elit. Mus vestibulum dui felis vulputate tortor. Dis quis bibendum scelerisque ultrices quam litora. Egestas nulla ridiculus inceptos nibh mollis eleifend imperdiet fringilla. Facilisi diam praesent nisl porta nulla accumsan luctus turpis. Tempor quam interdum integer egestas urna montes nulla. Enim aptent facilisi duis vitae fames nec. Leo sit egestas vitae adipiscing ornare sollicitudin. Montes enim duis feugiat dictum penatibus eleifend malesuada orci. Nunc volutpat gravida suscipit ultricies vitae habitant?",
    strategyAlignment:
      "Lorem ipsum odor amet, consectetuer adipiscing elit. Mus vestibulum dui felis vulputate tortor. Dis quis bibendum scelerisque ultrices quam litora. Egestas nulla ridiculus inceptos nibh mollis eleifend imperdiet fringilla. Facilisi diam praesent nisl porta nulla accumsan luctus turpis. Tempor quam interdum integer egestas urna montes nulla. Enim aptent facilisi duis vitae fames nec. Leo sit egestas vitae adipiscing ornare sollicitudin. Montes enim duis feugiat dictum penatibus eleifend malesuada orci. Nunc volutpat gravida suscipit ultricies vitae habitant?",
    createdDate: new Date(),
    innovationScore: 0,
    towards2050Ids: [],
    successPillarIds: [],
    impactIds: [],
    approval: {
      id: "",
      isApproved: false,
      userId: "",
      createdDate: new Date(),
    },
    votes: [],
    comments: [],
  };
  //Todo replace when backend in place with useUpdateIdea();
  const updateIdea = (idea: Idea) => {};
  //Todo replace when backend in place with useDeleteIdea;
  const deleteIdea = (ideaId: string) => {};
  


  const navigate = useNavigate();

  const [modalProps, setModalProps] = useState({
    showModal: false,
    body: "",
    buttons: [
      {
        buttonText: "Cancel",
        buttonColor: "bg-AlburyCoral",
        size: "sm" as "sm" | "lg",
        textSize: "sm" as "sm" | "lg",
        onClick: () => {
          setModalProps((old) => {
            return { ...old, showModal: false };
          });
        },
      },
      {
        buttonText: "Ok",
        buttonColor: "bg-AlburyAqua",
        size: "sm" as "sm" | "lg",
        textSize: "sm" as "sm" | "lg",
        onClick: () => {
          setModalProps((old) => {
            return { ...old, showModal: false };
          });
        },
      },
    ],

    header: "",
  });

  const buttons =
    isAdmin &&
    (isEditing ? (
      <div className="flex flex-row-reverse ">
        <IconButton
          icon={<Save />}
          tooltip="Save Changes"
          onClick={() => {
            setModalProps((old) => ({
              ...old,
              header: "Delete",
              body: "Are you sure you wish to permanently delete this idea? Please note this action cannot be undone.",
              showModal: true,
              buttons: [
                {
                  buttonText: "Cancel",
                  buttonColor: "bg-AlburyCoral",
                  size: "sm" as "sm" | "lg",
                  textSize: "sm" as "sm" | "lg",
                  onClick: () => {
                    setModalProps((old) => {
                      return { ...old, showModal: false };
                    });
                  },
                },
                {
                  buttonText: "Ok",
                  buttonColor: "bg-AlburyAqua",
                  size: "sm" as "sm" | "lg",
                  textSize: "sm" as "sm" | "lg",
                  onClick: () => {
                    deleteIdea(idea.id);

                    setModalProps((old) => {
                      return { ...old, showModal: false };
                    });

                    navigate("/");
                  },
                },
              ],
            }));
            setIsEditing((old) => !old);
          }}
        />
        <IconButton
          onClick={() => {
            setIsEditing((old) => !old);
          }}
          icon={<XIcon />}
          tooltip="Discard Changes"
        />
      </div>
    ) : (
      <div className="flex flex-row-reverse ">
        <IconButton
          icon={<Trash2 />}
          tooltip="Delete Idea"
          onClick={() => {
            setModalProps((old) => ({
              ...old,
              header: "Delete",
              body: "Are you sure you wish to permanently delete this idea? Please note this action cannot be undone.",
              showModal: true,
              buttons: [
                {
                  buttonText: "Cancel",
                  buttonColor: "bg-AlburyCoral",
                  size: "sm" as "sm" | "lg",
                  textSize: "sm" as "sm" | "lg",
                  onClick: () => {
                    setModalProps((old) => {
                      return { ...old, showModal: false };
                    });
                  },
                },
                {
                  buttonText: "Ok",
                  buttonColor: "bg-AlburyAqua",
                  size: "sm" as "sm" | "lg",
                  textSize: "sm" as "sm" | "lg",
                  onClick: () => {
                    deleteIdea(idea.id);

                    setModalProps((old) => {
                      return { ...old, showModal: false };
                    });

                    navigate("/");
                  },
                },
              ],
            }));
          }}
        />
        <IconButton
          icon={<PencilLineIcon />}
          onClick={() => {
            setIsEditing((old) => !old);
          }}
        />
      </div>
    ));

  return (
    <>
      <Modal {...modalProps} />
      {isEditing ? (
        <EditIdeaContent
          idea={idea}
          isAdmin={isAdmin}
          onInputChange={() => {}}
          buttons={buttons}
        />
      ) : (
        <ViewIdeaContent
          idea={idea}
          isAdmin={isAdmin}
          comments={comments}
          commentCount={commentCount}
          buttons={buttons}
        />
      )}
    </>
  );
}

export type Approval = {
  id: string;
  isApproved: boolean;
  userId: string;
  createdDate: Date;
};

export type Vote = {
  id: string;
  voteStatus: number;
  ideaId: string;
  userId: string;
};

export type Comment = {
  id: string;
  content: string;
  userId: string;
};

export type Idea = {
  id: string;
  name: string;
  description: string;
  benefit: string;
  progressUpdate: string;
  innovationMetric: string;
  keyStakeholders: string;
  strategyAlignment: string;
  panelDate?: Date;
  createdDate: Date;
  innovationScore: number;
  assignedClusterId?: string;
  ideatorClusterId?: string;
  stageId?: string;
  innovationTypeId?: string;
  towards2050Ids: string[];
  successPillarIds: string[];
  impactIds: string[];
  approval: Approval;
  votes: Vote[];
  comments: Comment[];
  userId?: string;
};
