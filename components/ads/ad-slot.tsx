"use client"

type AdSlotProps = {
  slotName: string
  width?: number | string
  height?: number | string
}

export function AdSlot({ slotName, width = "100%", height = 120 }: AdSlotProps) {
  return (
    <div
      role="complementary"
      aria-label={`Advertisement - ${slotName}`}
      className="w-full border border-dashed bg-muted/30 text-muted-foreground rounded-lg flex items-center justify-center transition-colors hover:bg-muted/50"
      style={{ minHeight: typeof height === "number" ? `${height}px` : height, width }}
    >
      <div className="p-6 text-center space-y-1">
        <div className="text-xs uppercase tracking-wider font-medium opacity-60">Ad Space</div>
        <div className="text-sm font-mono">{slotName}</div>
        <div className="text-xs opacity-50">Replace with AdSense code</div>
      </div>
    </div>
  )
}
