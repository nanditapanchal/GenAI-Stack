import React, { useCallback, useState } from 'react'
import ReactFlow, { addEdge, MiniMap, Controls, Background } from 'reactflow'

export default function WorkflowEditor({ workflow, onChat }){
  const [elements, setElements] = useState([
    { id: '1', type: 'default', data: { label: 'User Query' }, position: { x: 50, y: 50 } },
    { id: '2', type: 'default', data: { label: 'Knowledge Base' }, position: { x: 300, y: 50 } },
    { id: '3', type: 'default', data: { label: 'LLM Engine' }, position: { x: 550, y: 50 } },
    { id: '4', type: 'default', data: { label: 'Output' }, position: { x: 800, y: 50 } },
  ])
  const onConnect = useCallback((params) => setElements((els) => addEdge(params, els)), [])
  return (
    <div style={{display:'flex', gap:12}}>
      <div style={{width:200}} className='card'>
        <h4>Components</h4>
        <div style={{marginTop:8}}>
          <div className='card' style={{padding:8, cursor:'grab'}}>User Query</div>
          <div className='card' style={{padding:8, marginTop:8, cursor:'grab'}}>Knowledge Base</div>
          <div className='card' style={{padding:8, marginTop:8, cursor:'grab'}}>LLM Engine</div>
          <div className='card' style={{padding:8, marginTop:8, cursor:'grab'}}>Output</div>
        </div>
        <div style={{marginTop:12}}>
          <button className='btn' onClick={onChat}>Chat with Stack</button>
        </div>
      </div>
      <div style={{flex:1, height:520}} className='card'>
        <ReactFlow elements={elements} onConnect={onConnect} snapToGrid={true} snapGrid={[15,15]}>
          <Background />
          <MiniMap />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  )
}
