import { SearchCaseStory, searchCaseMetadata } from "@/components/studio/SearchCaseStory";
import { project as nextProject } from "../the-walker-group/content";
import { project } from "./content";

export const metadata = searchCaseMetadata(project);

export default function SearchCasePage() {
  return <SearchCaseStory entry={project} next={nextProject} />;
}
