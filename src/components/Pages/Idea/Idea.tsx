import { useParams } from "react-router-dom";
import ViewIdea from "../../ViewIdea/ViewIdea";

export default function Idea() {
  const { id } = useParams();
  return <ViewIdea ideaId={id ?? ""} isAdmin />;
}
