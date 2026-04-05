import React from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SendHorizonal, Hash } from "lucide-react"

interface MessageInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: (e: React.FormEvent) => void
  chatId: string
}

export const MessageInput: React.FC<MessageInputProps> = ({
  value,
  onChange,
  onSubmit,
  chatId,
}) => {
  return (
    <form onSubmit={onSubmit} className="px-6 py-4 border-t bg-background">
      <div className="flex items-center gap-2 bg-muted/50 rounded-xl border px-3 py-1 focus-within:ring-2 focus-within:ring-primary/30 focus-within:border-primary/50 transition-all">

        {/* Prefijo sala */}
        <div className="flex items-center gap-0.5 text-xs text-muted-foreground shrink-0 pr-1 border-r mr-1">
          <Hash size={11} />
          <span>{chatId}</span>
        </div>

        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Escribe un mensaje..."
          className="border-0 bg-transparent shadow-none focus-visible:ring-0 px-0 text-sm h-9"
        />

        <Button
          type="submit"
          size="icon"
          disabled={!value.trim()}
          className="h-8 w-8 shrink-0 rounded-lg"
        >
          <SendHorizonal size={15} />
        </Button>

      </div>
    </form>
  )
}