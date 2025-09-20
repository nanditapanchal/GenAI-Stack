import React, { useState } from 'react'
import Dashboard from './pages/Dashboard'
import WorkflowEditor from './pages/WorkflowEditor'
import ChatWindow from './pages/ChatWindow'

export default function App(){
  const [page, setPage] = useState('dashboard')
  const [currentWorkflow, setCurrentWorkflow] = useState(null)
  return (
    <div>
      <div className='topbar'>
        <div style={{paddingLeft:12}}>GenAI Stack</div>
        <div style={{paddingRight:12}}>
          <button onClick={()=>setPage('dashboard')} className='btn'>My Stacks</button>
        </div>
      </div>
      <div className='container'>
        {page==='dashboard' && <Dashboard onOpen={(wf)=>{setCurrentWorkflow(wf); setPage('editor')}}/>}
        {page==='editor' && <WorkflowEditor workflow={currentWorkflow} onChat={()=>setPage('chat')}/>}
        {page==='chat' && <ChatWindow workflow={currentWorkflow}/>}
      </div>
    </div>
  )
}
