export type Project = {
  id: string
  name: string
  description: string
  githubUrl: string
  screenshotUrl: string | null
  tags?: string[]
}

// 替换为你的真实项目数据
export const projects: Project[] = [
  {
    id: 'aiops',
    name: 'AIOps 智能运维平台',
    description: '基于大语言模型的智能运维系统，支持告警聚合、根因分析与自动处置，显著降低 MTTR。',
    githubUrl: 'https://github.com/your-username/aiops',
    screenshotUrl: null,
    tags: ['Python', 'LLM', 'Kubernetes'],
  },
  {
    id: 'personal-website',
    name: '个人品牌站',
    description: '使用 React 19 + Vite + Tailwind CSS v4 构建的个人作品集网站，支持亮/暗模式与动态粒子背景。',
    githubUrl: 'https://github.com/your-username/my-website',
    screenshotUrl: null,
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'openspec-cli',
    name: 'OpenSpec CLI 工具集',
    description: '规格驱动开发工作流工具，通过结构化制品（proposal / spec / design / tasks）约束 AI 编码行为。',
    githubUrl: 'https://github.com/your-username/openspec',
    screenshotUrl: null,
    tags: ['Node.js', 'TypeScript', 'CLI'],
  },
  {
    id: 'data-pipeline',
    name: '实时数据管道',
    description: '基于 Kafka + Flink 构建的流式数据处理管道，支持每秒百万级事件处理与实时聚合分析。',
    githubUrl: 'https://github.com/your-username/data-pipeline',
    screenshotUrl: null,
    tags: ['Kafka', 'Flink', 'Java'],
  },
]
