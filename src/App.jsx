import Contact from "./Contact"
import { useEffect, useState } from "react"
import ContactForm from "./ContactForm"
import Modal from "./Modal"
import { FaSearch} from "react-icons/fa"
import Header from "./Header"




function App() {
 
  const[select,setSelect]=useState([])
  const[edit ,setEdit] =useState(false)
  const[contact , setContact] = useState([])
  const[data , setData] =useState ({ id:Date.now(),  name: "" , email: "" ,phone:""})
  const[modal ,setModal] =useState(false)
  const[deleteTarget, setDeleteTarget]= useState(null)
  const[search,setSearch] =useState("")
  const[error,setError]=useState({})

  
  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res=>res.json())
    .then ((json)=>{setContact(json)} )
    
    
  },[])



const addHandler =()=>{
  setContact([...contact ,data])
  setData({ id:Date.now(),  name: "" , email: "" ,phone:""})

}

const deleteHandler =(id)=>{
  setContact((contact.filter((item)=>(item.id !== id))))

}



const selectHandler=(item)=>{
  
    setData(item)
      setEdit(true)
}

const editHandler=()=>{
  setContact(contact.map((item)=> item.id === data.id  ?data :item))
  setEdit(false)
  setData({ id:Date.now(),  name: "" , email: "" ,phone:""})
}


const searchHandler=(e)=>{
  setSearch(e.target.value)
}


 const filteredItem=contact.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()))   

 const validation =()=>{
  const newError ={}
  if(!data.name.trim()) newError.name ="please enter your name"
  
    if(!data.email.trim()) newError.email ="please enter your email"
  
    if(!data.phone.trim()) newError.phone ="please enter your phone"
  
  setError(newError)
  return Object.keys(newError).length === 0
 }


const addOrEditHandler=()=>{
  if(!validation())
    return
  if(edit){editHandler()}
  else{addHandler()}
    
}



 

  return (
    <>
  <Header />
  <input type="text"  value={search} onChange={searchHandler} placeholder="search your desired name"/>
  < FaSearch  className={"searchicon"}/>
   <ContactForm  addHandler={addHandler} addOrEditHandler={addOrEditHandler}   edit={edit} setEdit={setEdit} editHandler={editHandler}  select={select}  setSelect={setSelect}  setContact={setContact} contact={contact} deleteTarget={deleteTarget} setDeleteTarget={setDeleteTarget} modal={modal} setModal={setModal}/>
 
<input type="text" placeholder="enter name" value={data.name} name="name" onChange={(e)=>setData ({...data , [e.target.name] : e.target.value})}/>
{error.name && <p style={{color:"red"}}>{error.name}</p>}
<input type="email" placeholder="enter email" value={data.email} name="email" onChange={(e)=> setData ({...data , [e.target.name] : e.target.value}) }/>
{error.email && <p style={{color:"red"}}>{error.email}</p>}
<input type="text" placeholder="enter phone" value={data.phone} name="phone" onChange={(e)=>setData  ({...data , [e.target.name] : e.target.value})}/>
{error.phone && <p style={{color:"red"}}>{error.phone}</p>}

    <Contact contact={filteredItem}   deleteHandler={deleteHandler} selectHandler={selectHandler}  select={select}  setSelect={setSelect}  setModal={setModal} modal={modal}  setDeleteTarget={setDeleteTarget}/>
    <Modal modal={modal}  setModal={setModal}  setSelect={setSelect} setContact={setContact}  deleteHandler={deleteHandler}  setDeleteTarget={setDeleteTarget} deleteTarget={deleteTarget}/>
    </>
  )
}

export default App
