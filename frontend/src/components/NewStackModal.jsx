import React, { useState } from 'react'

export default function NewStackModal({ onClose, onCreate }){
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  return (
    <div style={{position:'fixed',left:0,top:0,right:0,bottom:0,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(0,0,0,0.4)'}}>
      <div style={{width:420}} className='card'>
        <h3>Create New Stack</h3>
        <div style={{marginTop:8}}>
          <label>Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} style={{width:'100%',padding:8,marginTop:6}}/>
        </div>
        <div style={{marginTop:8}}>
          <label>Description</label>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} style={{width:'100%',padding:8,marginTop:6, height:100}}/>
        </div>
        <div style={{display:'flex',justifyContent:'flex-end',gap:8, marginTop:12}}>
          <button onClick={onClose}>Cancel</button>
          <button className='btn' onClick={()=>onCreate({name, description:desc})}>Create</button>
        </div>
      </div>
    </div>
  )
}
