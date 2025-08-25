import React from 'react'
import myImage from '../assets/react.svg'

const Navbar = () => {
    return (
        <>
            <nav style={{backgroundColor: 'rgba(0, 15, 64, 1)', display: 'flex', justifyContent: 'space-between', alignContent:"center", padding: '20px 80px'}}>
                <img src={myImage} alt="" />
                <ul style={{color: 'white', listStyle: 'none'}}>
                    <li style={{ display:"inline-block", margin: "140px"}}>Home</li>
                    <li style={{ display:"inline-block", margin: "140px"}}>About</li>
                    <li style={{ display:"inline-block", margin: "140px"}}>Contact</li>
                </ul>
            </nav>
        </>
    )
}

export default Navbar