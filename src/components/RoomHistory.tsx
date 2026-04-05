import React from "react"
import { Hash, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

interface RoomHistoryProps {
  rooms: string[]
  currentRoom: string
  onSelectRoom: (room: string) => void
  onRemoveRoom: (room: string) => void
}

export const RoomHistory: React.FC<RoomHistoryProps> = ({
  rooms,
  currentRoom,
  onSelectRoom,
  onRemoveRoom,
}) => {
  if (rooms.length === 0) return null

  return (
    <aside className="w-48 shrink-0 border-r bg-muted/20 flex flex-col">
      <div className="px-4 py-3 border-b">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Salas
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-0.5 p-2">
          {rooms.map((room) => {
            const isActive = room === currentRoom

            return (
              <div
                key={room}
                className={cn(
                  "group flex items-center gap-1 rounded-md px-2 py-1.5 cursor-pointer transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                onClick={() => onSelectRoom(room)}
              >
                <Hash size={13} className="shrink-0" />
                <span className="text-sm truncate flex-1">{room}</span>

                {/* Botón eliminar — solo si no es la activa */}
                {!isActive && (
                  <button
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:text-destructive"
                    onClick={(e) => {
                      e.stopPropagation()
                      onRemoveRoom(room)
                    }}
                  >
                    <X size={11} />
                  </button>
                )}

                {isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                )}
              </div>
            )
          })}
        </div>
      </ScrollArea>
    </aside>
  )
}