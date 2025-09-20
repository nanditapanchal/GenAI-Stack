import React, { useState } from 'react'
import NewStackModal from '../components/NewStackModal'

export default function Dashboard({ onOpen }){
  const [show, setShow] = useState(false)
  const [stacks, setStacks] = useState([
    {id:1, name:'Chat With AI', description:'Chat with docs'},
    {id:2, name:'Content Writer', description:'Draft content'}
  ])
  return (
    <div>
      <h2>My Stacks</h2>
      <div style={{marginTop:12}}>
        <button className='btn' onClick={()=>setShow(true)}>+ New Stack</button>
      </div>
      <div style={{display:'flex', gap:12, marginTop:16}}>
        {stacks.map(s=> (
          <div key={s.id} className='card' style={{width:220}}>
            <h4>{s.name}</h4>
            <p style={{fontSize:13}}>{s.description}</p>
            <div style={{display:'flex',gap:8, marginTop:8}}>
              <button className='btn' onClick={()=>onOpen(s)}>Edit Stack</button>
            </div>
          </div>
        ))}
      </div>
      {show && <NewStackModal onClose={()=>setShow(false)} onCreate={(wf)=>{setStacks([...stacks, {...wf,id:stacks.length+1}]); setShow(false)}}/>}
    </div>
  )
}
