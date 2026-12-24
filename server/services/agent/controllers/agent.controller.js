import axios from 'axios'
import { graph } from '../graph/graph.js'
import { addMessage } from '../config/memory.js'

export const agent = async (req, res) => {

    try {
        const { prompt, conversationId, agent } = req.body

        await axios.post(`${process.env.CHAT_SERVICE_URL}/save-message`, {
            conversationId, role: "user", content: prompt
        })

        const result = await graph.invoke({
            prompt, conversationId, agent 
        })
        const response = result.aiResponse

        await addMessage(conversationId, "user", prompt)


        await axios.post(`${process.env.CHAT_SERVICE_URL}/save-message`, {
            conversationId, role: "assistant", content: result.aiResponse, images: result.images
        })
        await addMessage(conversationId, "assistant", response)

        return res.status(200).json({
            answer: result.aiResponse,
            images:result.images
        })
    } catch (error) {
        // return res.status(500).json({message: `agent error${error}`})

        console.error("========== AGENT ERROR ==========")
        console.error("Message:", error.message)
        console.error("Response:", error.response?.data)
        console.error("Stack:", error.stack)
        console.error("=================================")

        return res.status(500).json({
            message: error.message
        })

    }
}