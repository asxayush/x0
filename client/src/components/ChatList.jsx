import { BotIcon, Code, FileText, Globe, ImageIcon, MessageSquare, Mic, Paperclip, Presentation, Send, Zap } from 'lucide-react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import sendMessage from '../features/sendMessage.js'
import { addMessages } from '../redux/messageSlice.js'
import { createConversation } from '../features/createConversation.js'
import { addConversation, setConvTitle, setSelectedConversation } from '../redux/conversationSlice.js'
import { updateConversation } from '../features/updateConversation.js'

function ChatList() {

  const [value, setValue] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("Auto")
  const dispatch = useDispatch()
  const { selectedConversation } = useSelector(state => state.conversation)
  console.log("conversation state:", selectedConversation)

  // const handleSendMessage = async () => {

  //   const payload = {
  //     prompt: value.trim(),
  //     conversationId: selectedConversation?._id
  //   }

  //   const data = await sendMessage(payload)
  //   console.log(data);


  // }

  const handleSendMessage = async () => {
    if (!value.trim()) return;


    let conversation = selectedConversation

    if (!conversation) {
      const conv = await createConversation()
      dispatch(setSelectedConversation(conv))
      dispatch(addConversation(conv))
      conversation = conv
    }

    if (conversation.title == 'New Conversation') {
      await updateConversation({ id: conversation?._id, title: value.trim() })
      dispatch(setConvTitle({ conversationId: conversation._id, title: value.slice(0, 40) }))
    }

    try {
      const payload = {
        prompt: value.trim(),
        conversationId: conversation?._id,
        agent: selectedAgent.toLowerCase()
      };

      console.log("Sending payload:", payload);

      dispatch(addMessages({ role: "user", content: value.trim() }))
      setValue(""); // Clear the input field after sending the message

      const data = await sendMessage(payload);

      dispatch(addMessages({ role: "assistant", content: data.answer, images: data.images }))

      console.log("AI Response:", data);





    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };


  const agents = [
    {
      id: "auto",
      icon: Zap,
      label: "Auto"
    },

    {
      id: "chat",
      icon: MessageSquare,
      label: ""
    },

    {
      id: "coding",
      icon: Code,
      label: "Coding"
    },

    {
      id: "pdf",
      icon: FileText,
      label: "PDF"
    },

    {
      id: "ppt",
      icon: Presentation,
      label: "PPT"
    },

    {
      id: "image",
      icon: ImageIcon,
      label: "Image"
    },

    {
      id: "search",
      icon: Globe,
      label: "Search"
    },
  ]

  return (
    <div className='w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]'>
      <div className='flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3'>


        <div className='flex w-[80%] gap-2 pr-2 flex-wrap'>
          {agents.map((agent) => {
            const isActive = selectedAgent == agent.label
            const Icon = agent.Icon
            return (
              <div
                onClick={() => setSelectedAgent(agent.label)}
                className={` flex cursor-pointer shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-all
            ${isActive ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]"
                    :

                    "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.07]"
                  }
            `}>

                <BotIcon size={14}
                  className={
                    isActive
                      ? "text-white"
                      : "text-slate-500"
                  }
                />

                {agent.label}
              </div>
            )
          })

          }
        </div>
        <textarea
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              handleSendMessage()
            }
          }}
          value={value}
          placeholder='Ask Anything...'
          className="w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
          rows={3}
        />
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-1'>
            <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer'>
              <Paperclip size={16} />
            </button >

            <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer'>
              <Mic size={16} />
            </button>
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!value.trim()}
            className={`flex items - center justify - center w - 8 h - 8 rounded - lg border - none transition - all duration - 150 ${value.trim() ? "cursor-pointer bg-gradient-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white" : "bg-white/[0.05] text-slate-600 cursor-not-allowed"}`}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatList