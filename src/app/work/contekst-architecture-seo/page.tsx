import { SearchCaseStory, searchCaseMetadata } from "@/components/studio/SearchCaseStory";
import { contekstSearchCase as project } from "@/data/studioSearchCases";

export const metadata = searchCaseMetadata(project);

export default function SearchCasePage() {
  return <SearchCaseStory entry={project} />;
}
