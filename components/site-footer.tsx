export default function SiteFooter() {
  return (
    <footer className="border-t bg-card mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="font-semibold text-lg">BlogPress</div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              A modern blogging platform built for creators who want to share their ideas and monetize their content.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 text-sm">
            <div className="space-y-2">
              <div className="font-medium">Legal</div>
              <div className="flex flex-col gap-2">
                <a className="text-muted-foreground hover:text-foreground transition-colors" href="/privacy-policy">
                  Privacy Policy
                </a>
                <a
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  href="/terms-and-conditions"
                >
                  Terms & Conditions
                </a>
              </div>
            </div>
            <div className="space-y-2">
              <div className="font-medium">Resources</div>
              <div className="flex flex-col gap-2">
                <a className="text-muted-foreground hover:text-foreground transition-colors" href="/faq">
                  FAQ
                </a>
                <a className="text-muted-foreground hover:text-foreground transition-colors" href="/blog">
                  Blog
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} BlogPress. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
