import React, { useEffect } from 'react'
import myHero from '../assets/hero.jpg'
import axios from 'axios'
import PropsBtn from '../components/PropsBtn'
import { useNavigate } from 'react-router-dom'
import {useDispatch, useSelector} from 'react-redux'
import { increment, decrement, incrementByAmount} from '../redux/counterSlice'

const Herosection = () => {
  let dispatch = useDispatch()
  let count = useSelector(state => state.counterReducer.count)
  // useSelector (function (state){return state})
  // console.log(count);
  let navigate = useNavigate()

  // const count = useSelector(state => state.counterReducer.counter)
  // const navigate = useNavigate()

  useEffect(() => {
    getDashboard()
  }, [])
  let token = localStorage.getItem("token");
  let url = "https://node-render-u7nh.onrender.com/dashboard"
  const getDashboard = () => {
    axios.get(url, {
      headers: {
        "Authorization": `Bearer ${token}`,4565
        "Content-Type": "application/json",
        "Accept": "application/json"
      }
    })
      .then((res) => {
        if (!res.data.status) {
          localStorage.removeItem("token")
          navigate("/signin")
        }
      })
      .catch((err) => {
        console.error("Error:", err.response ? err.response.data : err);
      })
  }
  const logOut = () => {
    localStorage.removeItem("token");
    navigate("/signin")
  }
  const test = () => {
    alert("Yeah on point")
  }
  const test1 = () => {
    alert("Yeah on point again")
  }
  const test2 = () => {
    alert("Yeah on point too")
  }
 
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '0px 300px', gap: '40px' }}>
        <div style={{ fontSize: "64px", fontWeight: "900" }}> Here is my Hero section</div>
        <img src={myHero} alt="hero" />
      </div>
      <button onClick={logOut}>Log Out</button>
      <PropsBtn title="Edit" color="btn btn-primary" test={test} />
      <PropsBtn title="Delete" color="btn btn-danger" test={test1} />
      <PropsBtn title="Rusticate" color="btn btn-success" test={test2} />
       
       <h3>{count}</h3>
      <button onClick={() => dispatch(increment())}>Increase</button>
      <button onClick={() => dispatch(decrement())}>Decrease</button>
      <button onClick={() => dispatch(incrementByAmount(20))}>Increase by 20</button>

    </>
  )
}

export default Herosection