import ProjectsView from "./ProjectsView";
import { pageMetadata, pages } from "../site";

export const metadata = pageMetadata("/projects", pages.projects.title, pages.projects.description);

export default function Projects() {
  return <ProjectsView />;
}
