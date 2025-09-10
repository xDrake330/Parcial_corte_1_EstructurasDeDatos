import React, { useState } from 'react'
import { loadList, saveList, saveFilter } from '../utils/storage.js'

export default function AddForm(){
  const [title, setTitle] = useState('')
  const [id, setId] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')

  function onFile(e){
    const f = e.target.files?.[0]
    setFile(f || null)
    if(f){
      const url = URL.createObjectURL(f)
      setPreview(url)
    }else{
      setPreview('')
    }
  }

  function commitAdd(url){
    const numId = Number(id)
    const newItem = { id: numId, title: title.trim(), url }
    const next = [...loadList(), newItem]
    saveList(next)
    saveFilter('')
    window.location.reload()
  }

  function addImage(e){
    e.preventDefault()
    const numId = Number(id)
    if(!title || !id || Number.isNaN(numId)) return

    if(file){
      const reader = new FileReader()
      reader.onload = (evt) => commitAdd(evt.target.result)
      reader.readAsDataURL(file)
    }else{
      commitAdd(`https://picsum.photos/id/${numId}/200/300`)
    }
  }

  function clearFile(){ setFile(null); setPreview('') }

  return (
    <form className="card" onSubmit={addImage} style={{display:'flex',flexDirection:'column',gap:'14px'}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 200px 1fr',gap:'16px'}}>
        <div className="field">
          <label>Título</label>
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Mi imagen" />
        </div>
        <div className="field">
          <label>ID (número)</label>
          <input className="input" value={id} onChange={e=>setId(e.target.value)} placeholder="Ej: 10" />
        </div>
        <div className="field">
          <label>Imagen (opcional)</label>
          <div className="row">
            <input className="input" type="file" accept="image/*" onChange={onFile} />
            <button type="button" className="btn ghost" onClick={clearFile}>Quitar</button>
          </div>
          {preview && (
            <div className="preview" style={{marginTop:8}}>
              <img src={preview} alt="preview" />
              <span className="small">Vista previa</span>
            </div>
          )}
        </div>
      </div>
      <div style={{display:'flex',gap:'10px',justifyContent:'flex-end'}}>
        <button className="btn" type="submit">Agregar</button>
        <button type="reset" className="btn ghost" onClick={()=>{setTitle('');setId('');clearFile()}}>Limpiar</button>
      </div>
    </form>
  )
}
