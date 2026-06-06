import { PortfolioList } from "@/components/portfolio-list"

export default function PortfolioPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pt-10 pb-16">
      <div className="flex max-w-3xl flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-normal">Portfolio</h1>
        <p className="text-lg leading-8 text-muted-foreground">
          A collection of my work
        </p>
      </div>

      <section className="mt-12">
        <PortfolioList />
      </section>
    </div>
  )
}
