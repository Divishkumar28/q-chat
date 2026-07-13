import React from 'react'
import "./ChatLayout.css"
import Sidebar from '../../components/sidebar/Sidebar/Sidebar'
import ChatWindow from '../../components/chat/ChatWindow/ChatWindow'

const ChatLayout = () => {
  return (
    <main className='chat-layout'>
        <Sidebar/>
        <ChatWindow/>
    </main>
  )
}

export default ChatLayout