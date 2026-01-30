/**
 * 项目数据（TECH_DESIGN：数组存储，便于后续添加修改）
 */
export interface Project {
  id: string;
  name: string;
  description: string;
  image?: string;
  techStack: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    name: '个人作品集',
    description: '使用 React + TypeScript + Tailwind 构建的深色主题作品集网站，支持响应式与渐变色强调。',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    link: '#',
  },
  {
    id: '2',
    name: '待添加项目',
    description: '在此填写项目简介，说明功能亮点与你的贡献。保持一两句话，便于快速浏览。',
    techStack: ['示例技术'],
    link: '#',
  },
];
