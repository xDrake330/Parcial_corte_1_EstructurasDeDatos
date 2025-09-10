const KEY_LIST = 'exam_images_v2'
const KEY_FILTER = 'exam_filter_v2'

export function loadList(){
  try{ return JSON.parse(localStorage.getItem(KEY_LIST)) || [] }catch{ return [] }
}
export function saveList(list){
  localStorage.setItem(KEY_LIST, JSON.stringify(list))
}
export function loadFilter(){
  try{ return localStorage.getItem(KEY_FILTER) || '' }catch{ return '' }
}
export function saveFilter(text){
  localStorage.setItem(KEY_FILTER, text)
}