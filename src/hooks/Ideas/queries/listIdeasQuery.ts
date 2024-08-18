import { Idea } from "../../../types";

interface FetchIdeasQueryProps {
  pageParam: number | null;
}

export const fetchIdeasQuery = async ({
  pageParam = null,
}: FetchIdeasQueryProps): Promise<{
  ideas: Idea[];
  nextPage: null | number;
}> => {
  const response = await fetch("api/ideas?page=" + (pageParam ?? 0));
  const json = await response.json();
  return { ideas: json, nextPage: null };
};
