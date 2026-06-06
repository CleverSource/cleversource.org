export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>
        Ryan{" "}
        <a
          className="text-foreground underline underline-offset-4"
          href="mailto:contact@cleversource.org"
        >
          contact@cleversource.org
        </a>
      </p>
    </footer>
  )
}
