"use client"

import { useState } from "react"
import { Github, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectModal, type Project } from "@/components/project-modal"

const projects: Project[] = [
  {
    title: "LiveFx",
    description:
      "ライブやイベント向けの双方向インタラクティブシステム。スマートフォンを使って演出に参加できる仕組み。",
    tech: ["React", "TypeScript", "Node.js", "WebSocket", "AWS"],
    role: "設計、フロント実装、仕様整理",
    highlight: "参加者体験を意識した設計、リアルタイム性の検討",
    details: `ライブやイベントで観客がスマートフォンを通じてリアルタイムで演出に参加できるシステムです。

主な機能：
- 観客のスマホ画面を一斉に制御して光の演出を実現
- WebSocketによるリアルタイム双方向通信
- 数百人規模の同時接続に対応した設計

開発期間中に得た学び：
- 大規模リアルタイム通信の設計パターン
- ユーザー体験を損なわない負荷分散の考え方
- イベント現場での運用を見据えた堅牢なエラーハンドリング`,
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "シフト管理アプリ",
    description: "シフト提出と管理を効率化するアプリ。",
    tech: ["GAS", "Spreadsheet", "JavaScript"],
    role: "UI改善、機能追加、運用目線での設計",
    highlight: "現場で使いやすい入力体験を重視",
    details: `アルバイトスタッフのシフト提出・管理を効率化するWebアプリケーションです。

主な機能：
- カレンダー形式での直感的なシフト入力
- 自動集計とスプレッドシート連携
- LINEへの通知機能

工夫した点：
- スマートフォンでの操作を最優先に考えたUI設計
- 入力ミスを防ぐバリデーションとフィードバック
- 既存のスプレッドシート運用を活かした段階的導入`,
    github: "https://github.com",
  },
  {
    title: "ITニュース配信システム",
    description: "ITニュースを収集・保存・配信する自動化システム。",
    tech: ["AWS Lambda", "Supabase", "Discord Bot", "GitHub Pages"],
    role: "構成設計、実装、データ保存設計",
    highlight: "定期実行、自動化、データ管理",
    details: `IT関連のニュースを自動収集し、Discord経由で配信するシステムです。

アーキテクチャ：
- AWS Lambdaによる定期的なニュース収集
- Supabaseでのデータ永続化
- Discord Botによる配信
- GitHub Pagesでのアーカイブ公開

技術的なポイント：
- サーバーレスアーキテクチャによる低コスト運用
- 重複排除とカテゴリ分類のロジック
- 障害時の自動リトライ機構`,
    github: "https://github.com",
    demo: "https://example.com",
  },
]

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="projects" className="py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-medium text-sky-dark uppercase tracking-widest mb-2">Projects</p>
          <h2 className="text-2xl md:text-3xl font-bold text-navy">
            制作物
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="bg-card rounded-2xl p-6 shadow-sm border border-border flex flex-col"
            >
              <h3 className="text-lg font-bold text-navy mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">
                {project.description}
              </p>

              <div className="space-y-4">
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 text-xs bg-sky-light/50 text-sky-dark rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Role & Highlight */}
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>
                    <span className="font-medium text-foreground">担当：</span>
                    {project.role}
                  </p>
                  <p>
                    <span className="font-medium text-foreground">工夫：</span>
                    {project.highlight}
                  </p>
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-sky-medium/30 text-sky-dark hover:bg-sky-light rounded-lg"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-1.5" />
                      GitHub
                    </a>
                  </Button>
                  {project.demo && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-sky-medium/30 text-sky-dark hover:bg-sky-light rounded-lg"
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1.5" />
                        Demo
                      </a>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-sky-medium/30 text-sky-dark hover:bg-sky-light rounded-lg"
                    onClick={() => setSelectedProject(project)}
                  >
                    詳しく
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
