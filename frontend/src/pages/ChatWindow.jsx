import React, { useState } from 'react'
import api from '../api'

export default function ChatWindow({ workflow }){
  const [msg, setMsg] = useState('')
  const [chat, setChat] = useState([])
  const send = async ()=>{
    if(!msg) return
    setChat(c=>[...c, {from:'user', text:msg}])
    try{
      const res = await api.post('/chat/', { query: msg, workflow_id: workflow?.id || 1, use_kb: false })
      setChat(c=>[...c, {from:'bot', text: res.data.response}])
    }catch(e){
      setChat(c=>[...c, {from:'bot', text: '(error) could not reach backend'}])
    }
    setMsg('')
  }
  return (
    <div className='card' style={{height:520, display:'flex', flexDirection:'column'}}>
      <div style={{flex:1, overflowY:'auto', padding:12}}>
        {chat.map((c,i)=>(<div key={i} style={{marginBottom:8, textAlign: c.from==='user' ? 'right' : 'left'}}><div style={{display:'inline-block',background:c.from==='user'?'#d1fae5':'#fff', padding:8, borderRadius:8}}>{c.text}</div></div>))}
      </div>
      <div style={{display:'flex', gap:8, padding:8}}>
        <input value={msg} onChange={e=>setMsg(e.target.value)} style={{flex:1,padding:8}} placeholder='Send a message'/>
        <button className='btn' onClick={send}>Send</button>
      </div>
    </div>
  )
}
