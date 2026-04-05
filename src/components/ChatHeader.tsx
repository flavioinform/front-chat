import React from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Hash, Wifi } from "lucide-react"

interface ChatHeaderProps {
  username: string
  chatId: string
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ username, chatId }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-background border-b">

      {/* Left — sala activa */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary/10 text-primary">
          <Hash size={18} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-sm font-semibold leading-tight">{chatId}</h1>
          <p className="text-xs text-muted-foreground leading-tight">Chat en tiempo real</p>
        </div>
      </div>

      {/* Right — usuario */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-medium">
          <Wifi size={13} />
          <span>Online</span>
        </div>

        <Separator orientation="vertical" className="h-5" />

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">{username}</span>
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
              {username[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

    </header>
  )
}