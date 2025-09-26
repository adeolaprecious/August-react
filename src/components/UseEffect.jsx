import React, { useState, useEffect} from 'react'

const UseEffect = () => {
    const [num, setNum] = useState(0)
    const [name, setName] = useState("Adeola")

  return (
    <h1 onClick={()=> setNum(num + 1)} >0</h1>
    
    <h1 onClick={()=> setName(name + 1)}>0</h1>

  )
}

export default UseEffect 