import { useParams } from "react-router-dom";
import ViewIdea from "../../ViewIdea/ViewIdea";
import useUser from "../../../hooks/User/useUser";

export default function Idea() {
  const { id } = useParams();
  const { isAdmin } = useUser();
  return <ViewIdea ideaId={id ?? ""} isAdmin={isAdmin} />;
}
