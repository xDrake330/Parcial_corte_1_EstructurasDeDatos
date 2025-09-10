import React, { useMemo } from 'react'
import AddForm from './components/AddForm.jsx'
import SearchBox from './components/SearchBox.jsx'
import ImageCard from './components/ImageCard.jsx'
import { loadList, loadFilter } from './utils/storage.js'

export default function App(){
  const list = loadList()
  const filter = (loadFilter()||'').trim().toLowerCase()

  const filtered = useMemo(()=>{
    if(!filter) return list
    return list.filter(x => String(x.title).toLowerCase().includes(filter))
  }, [list, filter])

  return (
    <div className="container">
      <div className="header">
        <h1 className="h1">Galeria De Imagenes</h1>
      </div>

      <AddForm/>
      <hr className="sep"/>
      <SearchBox/>

      <div className="grid">
        {filtered.map(item => <ImageCard key={item.id + '-' + item.title} img={item} />)}
      </div>

      <footer>
        {/* Sin autor / sin frases promocionales */}
      </footer>
    </div>
  )
}