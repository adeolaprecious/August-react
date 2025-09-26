import React from 'react'

const PropsBtn = ({title, color, test}) => {
  return (
    <>
      <button className={color} onClick={test} >{title}</button>
    </>
  )
}

export default PropsBtn