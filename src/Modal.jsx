import React from 'react'

function Modal({modal,setModal,setDeleteTarget,deleteTarget,setContact,setSelect}) {
  return (
    <div className={"modal"}>{modal && (<div> 
        <p>"Are you sure to delete this item?</p> 
        <button onClick={ ()=>{ 
          const istoDelete=Array.isArray(deleteTarget) ? deleteTarget : [deleteTarget]
          setContact(prev =>(prev.filter((item)=> !istoDelete.includes(item.id))))
          setSelect([])
        setModal(false)
        setDeleteTarget (null)

        }  
              
        }>confirm</button>
        <button onClick={()=>{setModal(false)
        setDeleteTarget(null)}
            
        }>cancel</button></div>)}
    </div>
  )
}

export default Modal