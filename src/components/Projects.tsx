/**
 * 项目展示：项目卡片列表
 * 每张卡片含：截图、标题、描述、技术栈标签（PRD/TECH_DESIGN）
 * 图片懒加载（AGENTS.md）
 */

import { projects } from '../data/projects';
import type { Project } from '../data/projects';

/** 单个项目卡片：截图、标题、描述、技术栈 */
function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      {/* 截图区域：有图显示图，无图显示占位 */}
      <div className="relative aspect-video w-full overflow-hidden rounded-t-xl bg-white/5">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} 截图`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-500/20 to-cyan-500/20"
            aria-hidden
          >
            <span className="text-4xl font-light text-white/30">
              {project.name.charAt(0)}
            </span>
          </div>
        )}
        {/* 顶部渐变遮罩，增强层次 */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none" />
      </div>

      {/* 文案区域 */}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="mb-2 text-xl font-semibold text-foreground">
          {project.name}
        </h3>
        <p className="mb-4 flex-1 text-sm text-gray-400 leading-relaxed line-clamp-3">
          {project.description}
        </p>
        {/* 技术栈标签 */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-cyan-200/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  const cardClassName =
    'group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-colors hover:border-violet-500/30 hover:bg-white/[0.07]';

  if (project.link) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClassName}
        aria-label={`查看项目：${project.name}`}
      >
        {content}
      </a>
    );
  }

  return <article className={cardClassName}>{content}</article>;
}

/**
 * 项目列表区块：标题 + 卡片网格
 */
export function Projects() {
  return (
    <section
      className="px-6 py-16 md:py-24"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="projects-heading"
          className="mb-10 text-center text-3xl font-bold md:text-4xl"
        >
          <span className="bg-gradient-to-r from-white via-gray-200 to-violet-200 bg-clip-text text-transparent">
            项目展示
          </span>
        </h2>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
