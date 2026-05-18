"use client"

import { useState } from "react"
import { Calendar, Flag, Users, Pencil, Code, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

// 通年活動
const yearlyActivities = [
  {
    icon: Calendar,
    title: "技術イベント参加",
    description: "勉強会やカンファレンスに参加し、最新技術のキャッチアップと交流を行っています。",
  },
  {
    icon: Pencil,
    title: "noteでの発信",
    description: "学んだことや考えたことをnoteで発信。言語化を通じて理解を深めています。",
  },
  {
    icon: Code,
    title: "チーム開発経験",
    description: "複数人での開発プロジェクトに参加し、GitやSlackを使った協働の経験があります。",
  },
]

// 単発活動（新しい順）
const oneTimeActivities = [
  {
    date: "2024.12",
    title: "〇〇ハッカソン 参加",
    description: "チームでWebアプリを開発し、優秀賞を受賞。",
  },
  {
    date: "2024.10",
    title: "〇〇カンファレンス 参加",
    description: "最新のフロントエンド技術について学ぶ。",
  },
  {
    date: "2024.08",
    title: "CTF大会 参加",
    description: "セキュリティの問題に挑戦し、チームで協力して解決。",
  },
  {
    date: "2024.06",
    title: "学内LT大会 登壇",
    description: "自作アプリについてプレゼンテーションを行う。",
  },
  {
    date: "2024.04",
    title: "〇〇勉強会 参加",
    description: "Reactの基礎について学ぶハンズオンに参加。",
  },
  {
    date: "2024.02",
    title: "インターンシップ 参加",
    description: "Web開発企業で2週間の実務体験。",
  },
  {
    date: "2023.12",
    title: "〇〇コンテスト 応募",
    description: "学生向けアプリコンテストに作品を出品。",
  },
]

const INITIAL_SHOW_COUNT = 4

export function ActivitiesSection() {
  const [showAll, setShowAll] = useState(false)
  const displayedActivities = showAll
    ? oneTimeActivities
    : oneTimeActivities.slice(0, INITIAL_SHOW_COUNT)

  return (
    <section id="activities" className="py-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-medium text-sky-dark uppercase tracking-widest mb-2">Activities</p>
          <h2 className="text-2xl md:text-3xl font-bold text-navy">
            活動
          </h2>
        </div>

        {/* 通年活動 */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-navy mb-4">通年の活動</h3>
          <div className="space-y-4">
            {yearlyActivities.map((activity) => (
              <div
                key={activity.title}
                className="bg-card rounded-2xl p-5 md:p-6 shadow-sm border border-border flex gap-4 items-start"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-sky-light/70 flex items-center justify-center">
                  <activity.icon className="w-5 h-5 text-sky-dark" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy mb-1">{activity.title}</h4>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 単発活動タイムライン */}
        <div>
          <h3 className="text-lg font-semibold text-navy mb-4">イベント・参加履歴</h3>
          <div className="relative">
            {/* タイムラインの線 */}
            <div className="absolute left-[5.5rem] top-0 bottom-0 w-px bg-border hidden md:block" />

            <div className="space-y-0">
              {displayedActivities.map((activity, index) => (
                <div
                  key={`${activity.date}-${activity.title}`}
                  className="flex gap-4 md:gap-6 items-start py-4 border-b border-border/60 last:border-b-0"
                >
                  {/* 日付 */}
                  <div className="flex-shrink-0 w-20 text-right">
                    <span className="text-sm font-medium text-sky-dark">
                      {activity.date}
                    </span>
                  </div>

                  {/* ドット */}
                  <div className="hidden md:flex flex-shrink-0 w-3 h-3 rounded-full bg-sky-medium mt-1.5 relative z-10" />

                  {/* コンテンツ */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-navy text-sm md:text-base">
                      {activity.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {activity.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* もっと見る / しまうボタン */}
            {oneTimeActivities.length > INITIAL_SHOW_COUNT && (
              <div className="mt-6 text-center">
                {!showAll ? (
                  <Button
                    variant="outline"
                    onClick={() => setShowAll(true)}
                    className="border-sky-medium/50 text-sky-dark hover:bg-sky-light/50 rounded-xl"
                  >
                    <ChevronDown className="w-4 h-4 mr-2" />
                    もっと見る
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    onClick={() => setShowAll(false)}
                    className="border-sky-medium/50 text-sky-dark hover:bg-sky-light/50 rounded-xl"
                  >
                    <ChevronUp className="w-4 h-4 mr-2" />
                    しまう
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
