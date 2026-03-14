
import React,{useState} from "react"
import axios from "axios"
import {useDispatch} from "react-redux"
import {setInteraction} from "../redux/interactionSlice"

export default function AIChatPanel(){

 const [message,setMessage] = useState("")
 const dispatch = useDispatch()

 const sendMessage = async ()=>{

   const res = await axios.post(
     "http://localhost:8000/ai-agent",
     {message}
   )

   dispatch(setInteraction(res.data))

   setMessage("")
 }

 return (
   <div>
     <h2>AI Assistant</h2>

     <textarea
       rows="6"
       value={message}
       onChange={(e)=>setMessage(e.target.value)}
       placeholder="Describe interaction..."
     />

     <br/><br/>

     <button onClick={sendMessage}>Log Interaction</button>
   </div>
 )
}
