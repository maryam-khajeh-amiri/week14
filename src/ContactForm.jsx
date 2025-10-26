import React from 'react'
import { RiDeleteBin2Fill} from "react-icons/ri"
import { MdOutlineContactPhone} from "react-icons/md"
import { MdEditNote} from "react-icons/md"

function ContactForm({ edit , addOrEditHandler,select,setDeleteTarget,setModal }) {
  return (
    
    <div className={"handledeleteadd"}>  <button  onClick={addOrEditHandler} >{edit ? < MdEditNote className={"edit-or-add"}/>  : <MdOutlineContactPhone   className={"edit-or-add"} /> }   </button> 
    {/* <button onClick={ ()=>{setDeleteTarget(select)
    setModal(true)}
    }
    >Delete All</button> */}
   
    < RiDeleteBin2Fill  onClick={ ()=>{setDeleteTarget(select)
    setModal(true)}
    }    className={"delete-all"}   />
     </div> 
  )
}

export default ContactForm


