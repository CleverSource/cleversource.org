import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pt-10 pb-16">
      <section className="grid items-start gap-12 md:grid-cols-[minmax(0,1fr)_260px]">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-semibold tracking-normal">About</h1>
          </div>
          <div className="flex flex-col gap-7 text-lg leading-8 text-balance">
            <p>
              Hey, I&apos;m Ryan. Most people know me as <b>cleversource</b>{" "}
              online.
            </p>
            <p>
              I&apos;m a software developer from the United States. Right now my
              time is split between being a full-time student and occasionally
              writing software for video games or contract work.
            </p>
            <p>
              If my portfolio interests you, and you have work for me, reach out
              to me at my email address.
            </p>
          </div>
        </div>

        <div className="flex justify-center md:justify-end md:pt-28">
          <Avatar className="size-48 md:size-56">
            <AvatarImage src="/ryan.jpg" alt="Ryan Caldwell" />
            <AvatarFallback className="text-4xl">RC</AvatarFallback>
          </Avatar>
        </div>
      </section>

      <section className="mt-16 flex flex-col gap-8">
        <Button asChild variant="outline" className="w-fit">
          <Link href="/">View portfolio</Link>
        </Button>
      </section>
    </div>
  )
}
