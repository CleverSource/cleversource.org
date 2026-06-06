"use client"

import * as React from "react"
import { ChevronDown, ExternalLink } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { cn } from "@/lib/utils"

type Role = {
  title: string
  type: string
  dates: string
  details: string[]
}

type PortfolioItem = {
  years: string
  months: string
  title: string
  href?: string
  summary: string
  tags?: string[]
  roles?: Role[]
}

const portfolioItems: PortfolioItem[] = [
  {
    years: "2025-Present",
    months: "November 2025 - Present",
    title: "Carolina Placement Inc.",
    href: "https://carolinaplacementinc.com/",
    summary: "It turns out I enjoy writing payroll software.",
  },
  {
    years: "2019-2025",
    months: "December 2019 - August 2025",
    title: "Island Royale",
    href: "https://www.roblox.com/games/1320186298/Island-Royale",
    summary:
      "A Roblox battle royale game. My work spanned across community operations, internal tools, gameplay, and backend engineering.",
    tags: ["Lua", "OOP", "Roblox"],
    roles: [
      {
        title: "Gameplay Engineer",
        type: "Full-time",
        dates: "April 2023 - August 2025",
        details: [
          "Developed and optimized scalable backend systems for Island Royale, a top Roblox third-person shooter with a peak of 1 million monthly active users and 400 million total play sessions, using Lua and Object-Oriented Programming",
          "Enhanced server performance, supporting peak concurrency of 40,132 players for smoother gameplay",
          "Reworked loot box and weapon systems to enable gun skins and rolling crates, boosting customization and engagement",
          "Improved matchmaking and session persistence, increasing player retention and overall user experience",
          "Improved development workflows by automating game server update flows, reducing update time from hours to minutes",
          "Ranked #470 in most played games on Roblox as of June 2026",
        ],
      },
      {
        title: "Community Manager",
        type: "Contract",
        dates: "December 2019 - May 2023",
        details: [
          "Led content creator relations, collaborating with major YouTubers including Denis, KreekCraft, SharkBlox, RussoPlays, and ThinkNoodles, contributing to over 11.9M+ YouTube views across hundreds of videos",
          "Managed and mentored 30+ volunteer staff across multiple communities",
          "Oversaw a partnered Discord community of 40,000+ members",
          "Directed all social media operations, coordinating update announcements on Twitter/X for an audience of 25,000+ followers",
          "Organized and hosted large-scale in-game tournaments with in-game prizes, livestreamed on Twitch with 2,000+ concurrent viewers",
          "Managed all in-game moderation operations and later engineered moderation systems as a Gameplay Engineer",
          "Successfully trained and transitioned a new Community Manager to ensure continuity of community operations during my transition to Gameplay Engineer",
        ],
      },
    ],
  },
  {
    years: "2021-2022",
    months: "August 2021 - April 2022",
    title: "Roblox",
    summary:
      "Volunteer NDA Quality Assurance Tester for a Roblox employee-led QA program, conducting pre-release testing of Roblox experiences and branded events developed with Roblox partners including Netflix, Vans, Ralph Lauren, and Nike under a Non-Disclosure Agreement (NDA).",
    tags: ["Quality Assurance", "Roblox"],
  },
]

export function PortfolioList() {
  const [openItem, setOpenItem] = React.useState<string | undefined>(undefined)

  return (
    <div className="flex flex-col gap-3">
      {portfolioItems.map((item) => {
        const isOpen = openItem === item.title

        return (
          <Collapsible
            key={item.title}
            open={isOpen}
            onOpenChange={(open) => setOpenItem(open ? item.title : undefined)}
            className="border-b pb-5"
          >
            <div className="grid gap-4 py-4 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-start">
              <HoverCard openDelay={150}>
                <HoverCardTrigger asChild>
                  <button className="w-fit text-left font-mono text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                    {item.years}
                  </button>
                </HoverCardTrigger>
                <HoverCardContent align="start">
                  <p className="font-medium">{item.months}</p>
                </HoverCardContent>
              </HoverCard>

              <div className="flex min-w-0 flex-col gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-semibold tracking-normal">
                    {item.title}
                  </h2>
                  {item.href && (
                    <Button
                      asChild
                      variant="link"
                      size="sm"
                      className="h-auto px-0"
                    >
                      <a href={item.href}>
                        Link
                        <ExternalLink data-icon="inline-end" />
                      </a>
                    </Button>
                  )}
                </div>
                <p className="max-w-2xl text-muted-foreground">
                  {item.summary}
                </p>
                {item.tags && (
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {item.roles && (
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-fit sm:ml-auto"
                  >
                    Details
                    <ChevronDown
                      data-icon="inline-end"
                      className={cn(
                        "transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </Button>
                </CollapsibleTrigger>
              )}
            </div>

            {item.roles && (
              <CollapsibleContent>
                <div className="ml-0 flex flex-col gap-6 border-l pl-5 sm:ml-[120px]">
                  {item.roles.map((role) => (
                    <article key={role.title} className="flex flex-col gap-2">
                      <div>
                        <h3 className="text-lg font-semibold tracking-normal">
                          {role.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {role.type} · {role.dates}
                        </p>
                      </div>
                      <ul className="flex flex-col gap-2 text-muted-foreground">
                        {role.details.map((detail) => (
                          <li key={detail} className="flex gap-2">
                            <span>-</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </CollapsibleContent>
            )}
          </Collapsible>
        )
      })}
    </div>
  )
}
