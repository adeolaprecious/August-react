import React from 'react'
import Products from '../components/Products'
import Button from '../components/Button'
import Cardsection from '../components/Cardsection'

const Contact = () => {
  const test1 = () => {
    alert("Green Button")
  }
   const test2 = () => {
    alert("Cyan Button")
  }
   const test3 = () => {
    alert("Warning Button")
  }
  return (
    <>
      <Products/>
      <Button title="Get out" color = 'btn btn-sucess' padding= 'py- px-3' test= {test1}/>
      <Button  title = "Get in" color='btn btn-info' test={test2}/>
      <Button  title = "Get in out" color= 'btn btn-warning' test={test3}/>
      <Cardsection title= 'Samsung Galaxy A07 6.7"'/>
      <Cardsection title= 'Samsung Galaxy A07 6.7"'/>
      <Cardsection title= 'Samsung Galaxy A07 6.7"'/>
      <Cardsection title= 'Samsung Galaxy A07 6.7"'/>
      <Cardsection title= 'Samsung Galaxy A07 6.7"'/>

    </>
  )
}

export default Contact