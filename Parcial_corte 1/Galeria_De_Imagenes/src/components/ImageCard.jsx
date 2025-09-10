import React from 'react'
import { loadList, saveList } from '../utils/storage.js'

export default function ImageCard({ img }){
  function removeOne(){
    const list = loadList()
    const next = list.filter(x => !(x.id === img.id && String(x.title) === String(img.title)))
    saveList(next)
    window.location.reload()
  }

  return (
    <div className="card">
      <img className="img" src={img.url} alt={img.title} />
      <div className="small" style={{marginTop:6}}>
        <div><b>{img.title}</b></div>
        <div>ID: {img.id}</div>
      </div>
      <div className="actions" style={{justifyContent:'flex-start'}}>
        <button className="btn danger" onClick={removeOne}>Eliminar</button>
      </div>
    </div>
  )
}
