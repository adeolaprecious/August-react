import React from 'react'
import myImage from '../assets/react.svg'
import {Link} from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            <nav style={{backgroundColor: 'rgba(0, 15, 64, 1)', display: 'flex', justifyContent: 'space-between', alignContent:"center", padding: '20px 20px'}} >
                <img src={myImage} alt="" />
                < ul style={{color: 'white', listStyle: 'none'}}>
                    < li style={{ display:"inline-block", margin: "10px"}} ><Link to = "/" >Home </Link> </li>
                    <li style={{ display:"inline-block", margin: "10px"}}> <Link to = "/about">About</Link></li>
                    <li style={{ display:"inline-block", margin: "10px"}}><Link to = "/contact">Contact</Link></li>
                    <li style={{ display:"inline-block", margin: "10px"}}><Link to = "/services">Services</Link></li>
                    <li style={{ display:"inline-block", margin: "10px"}}><Link to = "/signup">Sign Up</Link></li>
                    <li style={{ display:"inline-block", margin: "10px"}}><Link to = "/signin">Sign In</Link></li>
                    
                </ul>
            </nav>
        </>
    )
}

export default Navbar