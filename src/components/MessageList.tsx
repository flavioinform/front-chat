import React, { useEffect, useRef } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MessageSquareDashed, LogIn, LogOut } from "lucide-react"

interface Message {
  type: "CHAT" | "JOIN" | "LEAVE"
  sender: string
  content?: string
}

interface MessageListProps {
  messages: Message[]
  username: string
}

export const MessageList: React.FC<MessageListProps> = ({ messages, username }) => {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <ScrollArea className="h-full">
      <div className="flex flex-col gap-1 px-6 py-4 min-h-full">

        {/* Estado vacío */}
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 flex-1 py-16 text-muted-foreground">
            <MessageSquareDashed size={36} strokeWidth={1.2} />
            <p className="text-sm">Sin mensajes aún. ¡Di hola!</p>
          </div>
        )}

        {messages.map((msg, i) => {
          // Sistema JOIN / LEAVE
          if (msg.type !== "CHAT") {
            return (
              <div
                key={i}
                className="flex items-center justify-center gap-1.5 py-1 text-xs text-muted-foreground"
              >
                {msg.type === "JOIN"
                  ? <LogIn size={11} className="text-emerald-500" />
                  : <LogOut size={11} className="text-rose-400" />
                }
                <span>
                  <span className="font-medium text-foreground">{msg.sender}</span>
                  {" "}{msg.type === "JOIN" ? "entró a la sala" : "salió de la sala"}
                </span>
              </div>
            )
          }

          const isOwn = msg.sender === username

          return (
            <div
              key={i}
              className={`flex items-end gap-2 mt-1 ${isOwn ? "flex-row-reverse" : "flex-row"}`}
            >
              {/* Avatar */}
              <Avatar className="h-7 w-7 shrink-0 mb-0.5">
                <AvatarFallback
                  className={`text-[11px] font-semibold ${
                    isOwn
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted-foreground/15 text-foreground"
                  }`}
                >
                  {msg.sender[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>

              {/* Bubble */}
              <div className={`flex flex-col gap-0.5 max-w-[65%] ${isOwn ? "items-end" : "items-start"}`}>
                {!isOwn && (
                  <span className="text-[11px] font-medium text-muted-foreground px-1">
                    {msg.sender}
                  </span>
                )}
                <div
                  className={`px-3.5 py-2 rounded-2xl text-sm leading-relaxed ${
                    isOwn
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            </div>
          )
        })}

        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}