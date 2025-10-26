import React from 'react'
import {IoIosContacts} from "react-icons/io"


function Header() {
  return (
    <div className={"header"}>
 <h1 style={{color:"blue"}}>Contact List</h1>
 <div>
<IoIosContacts  className={"contacticon"}/>
 </div>
 

    </div>
  )
}

export default Header