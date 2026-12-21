import React, { useEffect } from 'react'
import Nav from './Nav'
import MessageList from './MessageList'
import ChatList from './ChatList'
import { useDispatch, useSelector } from 'react-redux'
import getMessages from '../features/getMessages'
import { setMessages } from '../redux/messageSlice'

function ChatArea() {

  const {selectedConversation} = useSelector(state=>state.conversation)
 const dispatch = useDispatch()

  useEffect(() => {
    const getMesg = async () => {
      if(selectedConversation){
        const data = await await getMessages(selectedConversation?._id)
        dispatch(setMessages(data))
      }
      
    }
    getMesg()
  } ,[selectedConversation])

  return (
    <div className='flex-1 flex flex-col'>
      <Nav />
      <MessageList />
      <ChatList /> 
    </div>
  )
}

export default ChatArea