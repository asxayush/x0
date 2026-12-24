
import api from '../../utils/axios.js'

const getMessages = async (conversationId) => {   // { conversationId } ya (id) mismatch nahi
  console.log("id received:", conversationId)
  const { data } = await api.get(`/api/chat/get-messages/${conversationId}`)
  return data
}

export default getMessages  