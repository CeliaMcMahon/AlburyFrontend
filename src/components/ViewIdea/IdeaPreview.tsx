import { ReactNode, useState } from "react";
import { EditIdeaContent } from "./EditIdeaContent/EditIdeaContent";
import { ViewIdeaContent } from "./ViewIdeaContent/ViewIdeaContent";
import IconButton from "../IconButton/IconButton";
import { PencilLineIcon, Save, Trash2, X as XIcon } from "lucide-react";
import Modal from "../Modal/Modal";
import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";

/**
 * Renders a page for viewing an idea. The page includes a title, description, and optional fields for benefits, innovation metrics, key stakeholders, and strategy alignment.
 *  There are also buttons for editing and deleting the idea. If the user is an admin, they can edit the email field, while non-admins cannot.
 * internally handles contact the database via hooks to update, approve, and delete ideas
 * 
 * @param {boolean} isAdmin - Indicates if the user has admin rights. Admins can edit the email field, while non-admins cannot.
 * @param {ReactNode} [comments] - Optional comments react node to be rendered on the page.
 * @param {number} [commentCount] - Optional comment count to be displayed on the page.
 * @returns {ReactElement} The ViewIdea component to be rendered.
 */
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
  const [idea,setIdea] = useState({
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
  })

  //Todo replace when backend in place with useUpdateIdea();
  const updateIdea = (idea:idea) => {console.log("Updating Idea", idea)};

  //Todo replace when backend in place with useDeleteIdea;
  const deleteIdea = (ideaId: string) => {console.log("Deleting Idea", ideaId)};

  //Todo replace when backend in place with useApproveIdea();
  const approveIdea = (ideaId: string) => {console.log("Approving Idea", ideaId)};

  //Todo replace when backend in place with useVoteIdea();
  const voteIdea = (ideaId: string) => {console.log("Voting Idea", ideaId)};


  const onFormChange = (field: keyof Idea, value: Idea[keyof Idea]) => {
    setIdea((old) => {
      return { ...old, [field]: value };
    });
  };
  //Todo: form reset function when backend in place and state is updated for form
  const resetForm = () => {console.log("Resetting Form")};

  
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
        buttonText: "Yes",
        buttonColor: "bg-AlburyAqua",
        size: "sm" as "sm" | "lg",
        textSize: "sm" as "sm" | "lg",
        onClick: () => {
          resetForm();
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
      <div className="flex flex-row-reverse gap-4 ">
        <IconButton
          icon={<Save />}
          tooltip="Save Changes"
          onClick={() => {
            updateIdea(idea);
            setIsEditing((old) => !old);
          }}
        />
        <IconButton
          onClick={() => {
            setModalProps((old) => ({
              ...old,
              header: "Cancel",
              body: "Are you sure you want to cancel? All unsaved progress will be lost.",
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
                  buttonText: "Yes",
                  buttonColor: "bg-AlburyAqua",
                  size: "sm" as "sm" | "lg",
                  textSize: "sm" as "sm" | "lg",
                  onClick: () => {
                    
                      setModalProps((old) => {
                      return { ...old, showModal: false };
                    });
                    setIsEditing((old) => !old);
          
                  },
                },
              ],
            }));
            
          }}
          icon={<XIcon />}
          tooltip="Discard Changes"
        />
        <div className="mx-5">
          <Button size="sm" fontSize="sm" onClick={() => {
                setModalProps((old) => ({
                  ...old,
                  header: "Approve",
                  body: "Are you sure you want to approve this idea and save all progress? Once an idea has been approved, it will be visible to all users.",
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
                      buttonText: "Yes",
                      buttonColor: "bg-AlburyAqua",
                      size: "sm" as "sm" | "lg",
                      textSize: "sm" as "sm" | "lg",
                      onClick: () => {
                        approveIdea(idea.id);
                        updateIdea(idea);
                        setModalProps((old) => {
                          return { ...old, showModal: false };
                        });
                        setIsEditing((old) => !old);
              
                      },
                    },
                  ],
                }));
              
            
          }}>
            Approve Idea
          </Button>
        </div>
      </div>
    ) : (
      <div className="flex flex-row-reverse gap-4">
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
                  buttonText: "Yes",
                  buttonColor: "bg-AlburyAqua",
                  size: "sm" as "sm" | "lg",
                  textSize: "sm" as "sm" | "lg",
                  onClick: () => {
                    deleteIdea(idea.id);
                    navigate("/");

                    setModalProps((old) => {
                      return { ...old, showModal: false };
                    });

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
          onInputChange={onFormChange}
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
