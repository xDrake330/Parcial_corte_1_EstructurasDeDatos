import React, { useState } from 'react'
import { loadFilter, saveFilter, saveList } from '../utils/storage.js'

export default function SearchBox(){
  const [filter, setFilter] = useState(loadFilter())

  function apply(){
    saveFilter(filter)
    window.location.reload()
  }

  function clearAll(){
    if(confirm('¿Borrar todos los libros/imágenes? Esta acción no se puede deshacer.')){
      saveList([])
      saveFilter('')
      window.location.reload()
    }
  }

  return (
    <div className="card">
      <label>Buscar por título</label>
      <div className="row" style={{marginTop:6, justifyContent:'space-between'}}>
        <input className="input" style={{flex:1,minWidth:220}} value={filter}
           onChange={e=>setFilter(e.target.value)}
           onBlur={apply}
           onKeyDown={e=>{ if(e.key==='Enter') apply() }}
           placeholder="Escribe y presiona Enter o sal del campo" />
        <div className="row" style={{gap:10}}>
          <button className="btn" onClick={apply}>Aplicar</button>
          <button className="btn ghost" onClick={clearAll}>Borrar todo</button>
        </div>
      </div>
      <div className="notice">Si dejas el campo vacío y aplicas, se mostrarán todas.</div>
    </div>
  )
}
