import React, { useEffect } from 'react'
import Nav from './Nav'
import MessageList from './MessageList'
import ChatList from './ChatList'
import { useDispatch, useSelector } from 'react-redux'
import getMessages from '../features/getMessages.js'
import { setMessages } from '../redux/messageSlice.js'

function ChatArea({ onOpenSidebar }) {

 const {selectedConversation} = useSelector(state=>state.conversation)
 const dispatch = useDispatch()

  useEffect(() => {
    const getMesg = async () => {

      

      if(selectedConversation){
        // if(selectedConversation.title=="New Conversation") return
        const data =  await getMessages(selectedConversation?._id)
        dispatch(setMessages(data))
      }
      
    }
    getMesg()
  } ,[selectedConversation])

  return (
    <div className='min-w-0 flex-1 flex flex-col'>
      <Nav onOpenSidebar={onOpenSidebar} />

      <MessageList />
      
      <ChatList /> 
    </div>
  )
}

export default ChatArea