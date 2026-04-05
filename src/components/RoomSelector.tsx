import React from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Hash, ArrowRight } from "lucide-react"

interface RoomSelectorProps {
  chatId: string
  roomInput: string
  onRoomInputChange: (value: string) => void
  onJoinRoom: () => void
}

export const RoomSelector: React.FC<RoomSelectorProps> = ({
  chatId,
  roomInput,
  onRoomInputChange,
  onJoinRoom,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") onJoinRoom()
  }

  return (
    <div className="flex items-center gap-3 px-6 py-3 border-b bg-muted/30">

      {/* Input grupo */}
      <div className="flex items-center gap-2 flex-1 max-w-xs">
        <div className="relative flex-1">
          <Hash
            size={14}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            value={roomInput}
            onChange={(e) => onRoomInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="nueva-sala"
            className="pl-7 h-8 text-sm"
          />
        </div>
        <Button
          onClick={onJoinRoom}
          size="sm"
          variant="secondary"
          className="h-8 gap-1.5"
        >
          Unirse
          <ArrowRight size={13} />
        </Button>
      </div>

      {/* Sala actual */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground ml-auto">
        <span>Sala:</span>
        <span className="font-medium text-foreground flex items-center gap-0.5">
          <Hash size={11} />
          {chatId}
        </span>
      </div>

    </div>
  )
}