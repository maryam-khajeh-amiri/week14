import Contactitem from "./Contactitem"
import  styles  from "./contact.module.css"
import { MdEdit} from "react-icons/md"
import { MdDelete} from "react-icons/md"


function Contact({contact,selectHandler,select,setSelect,setModal ,setDeleteTarget}) {


  return (
    <div   >
 
    { contact.map((cont)=><div key={cont.id}  className={styles.main} >  <p>{cont.name} </p> 
        <p>{cont.email}</p>  
         <p>{cont.phone}</p> 
          {/* <button onClick={()=>selectHandler(cont)}>Edit</button> */}
          < MdEdit  onClick={()=>selectHandler(cont)} className={"styleIcon"} />
          {/* <button onClick={   ()=>{setDeleteTarget(cont.id)
             setModal(true)  } }>Delete</button> */}
             < MdDelete   onClick={   ()=>{setDeleteTarget(cont.id)
             setModal(true)  } }className={"styleIcon"}/>
         <input type="checkbox"  checked={select.includes(cont.id)}  onChange={(e)=>{if(e.target.checked){
          setSelect([...select ,cont.id])

         }
        else{setSelect(select.filter((id)=>id !== cont.id))}}
         }/>
          </div>
)}


        <Contactitem  contact={contact} />
    </div>
  )
}

export default Contact