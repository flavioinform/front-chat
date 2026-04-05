import React, { useEffect, useRef, useState } from "react"
import { createStompClient } from "../api/websocket"
import { useAuth } from "../context/AuthContext"

import { ChatHeader } from "../components/ChatHeader"
import { RoomSelector } from "../components/RoomSelector"
import { RoomHistory } from "../components/RoomHistory"
import { MessageList } from "../components/MessageList"
import { MessageInput } from "../components/MessageInput"
import ButtonOut from "@/components/ButtonOut"

export const ChatPage = () => {
  const { username: rawUsername } = useAuth()
  const username = rawUsername ?? "anon"

  const clientRef = useRef<any>(null)
  const subscriptionRef = useRef<any>(null)

  const [messages, setMessages] = useState<any[]>([])
  const [inputValue, setInputValue] = useState("")
  const [chatId, setChatId] = useState("general")
  const [roomInput, setRoomInput] = useState("")
  const [roomHistory, setRoomHistory] = useState<string[]>(["general"])

  // 📜 CARGAR HISTORIAL al cambiar de sala
  useEffect(() => {
    if (!chatId) return

    fetch(`http://localhost:8080/api/messages/${chatId}`)
      .then(res => res.json())
      .then((data) => setMessages(data))
      .catch(err => console.error("Error cargando historial:", err))

  }, [chatId])

  // 🔥 CONEXIÓN WEBSOCKET
  useEffect(() => {
    const client = createStompClient()
    clientRef.current = client

    client.onConnect = () => {
      console.log("✅ Conectado a:", chatId)

      if (subscriptionRef.current) {
        subscriptionRef.current.unsubscribe()
      }

      subscriptionRef.current = client.subscribe(
        `/topic/chat/${chatId}`,
        (payload: any) => {
          const message = JSON.parse(payload.body)
          setMessages((prev) => [...prev, message])
        }
      )

      client.publish({
        destination: "/app/chat.addUser",
        body: JSON.stringify({ sender: username, chatId, type: "JOIN" }),
      })
    }

    client.activate()

    return () => {
      subscriptionRef.current?.unsubscribe()
      client.deactivate()
    }
  }, [chatId])

  // 📤 ENVIAR MENSAJE
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || !clientRef.current?.connected) return

    clientRef.current.publish({
      destination: "/app/chat.sendMessage",
      body: JSON.stringify({
        sender: username,
        content: inputValue,
        chatId,
        type: "CHAT",
      }),
    })

    setInputValue("")
  }

  // 🔄 CAMBIAR SALA
  const switchRoom = (newRoom: string) => {
    if (newRoom === chatId) return
    setMessages([])
    setChatId(newRoom)
  }

  const handleJoinRoom = () => {
    if (!roomInput.trim()) return
    const newRoom = roomInput.trim()

    setRoomHistory((prev) =>
      prev.includes(newRoom) ? prev : [...prev, newRoom]
    )

    switchRoom(newRoom)
    setRoomInput("")
  }

  const handleSelectRoom = (room: string) => {
    switchRoom(room)
  }

  const handleRemoveRoom = (room: string) => {
    setRoomHistory((prev) => prev.filter((r) => r !== room))
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-900 to-slate-950 text-white">
      <ChatHeader username={username} chatId={chatId} />

      <ButtonOut />

      <RoomSelector
        chatId={chatId}
        roomInput={roomInput}
        onRoomInputChange={setRoomInput}
        onJoinRoom={handleJoinRoom}
      />

      {/* Cuerpo: sidebar + chat */}
      <div className="flex flex-1 overflow-hidden">
        <RoomHistory
          rooms={roomHistory}
          currentRoom={chatId}
          onSelectRoom={handleSelectRoom}
          onRemoveRoom={handleRemoveRoom}
        />

        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 overflow-hidden">
            <MessageList messages={messages} username={username} />
          </div>

          <MessageInput
            value={inputValue}
            onChange={setInputValue}
            onSubmit={handleSend}
            chatId={chatId}
          />
        </div>
      </div>
    </div>
  )
}