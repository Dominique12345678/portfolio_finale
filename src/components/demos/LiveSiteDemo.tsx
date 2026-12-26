import type { Project } from '../../types';

export default function LiveSiteDemo({ project }: { project: Project }) {
  return (
    <iframe
      src={project.demo}
      title={`Site ${project.title}`}
      className="h-[calc(92dvh-15rem)] min-h-[30rem] w-full rounded-xl border border-line bg-white"
    />
  );
}
