import React, { useState } from 'react'
import styled from 'styled-components';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [fullName, setfullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [profilePicture, setProfilePicture] = useState('')
  const [allUsers, setAllUsers] = useState([])
  const navigate = useNavigate()

  const addUsers = () => {
    let newUser = { fullName, email, password, profilePicture }
    axios.post('https://node-render-u7nh.onrender.com/user/register', newUser)
      .then((res) => {
        console.log('Response:', res.data);
        alert(res.data.message || "Signup successful! Please login");

        setAllUsers([...allUsers, newUser]);
        navigate("/signin");

      })
      .catch((err) => {
        console.error("Error:", err.response ? err.response.data : err);;
        alert("Signup failed, try again later");

      })
  };


  return (
    <>
      <StyledWrapper>
        <form className="form" >
          <p className="title">Register </p>
          <p className="message">Signup now and get full access to our app. </p>
          <label>
            < input className="input" type="text" placeholder='Full Name' name='fullName' onChange={(e) => setfullName(e.target.value)} />
          </label>
          <label>
            <input className="input" type="email" placeholder='Email' name='email' onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            <input className="input" type="password" placeholder='Password' name='password' onChange={(e) => setPassword(e.target.value)} />
          </label>
          <label>
            <input className="input" type="text" placeholder='Profile Picture URL' name='profilePicture' onChange={(e) => setProfilePicture(e.target.value)} />
          </label>
          <button className="submit" type="button" onClick={addUsers}>Sign Up</button>
        </form>


        <h1>All Users</h1>
        {allUsers.length === 0 ? (
          <p>No user signed up yet.</p>
        ) : (
          allUsers.map((user, index) => (
            <div key={index}>
              <h2>{user.fullName}</h2>
              <p>Email: {user.email}</p>
              <img src={user.profilePicture} alt="profile" width="100" />
            </div>
          ))
        )}

      </StyledWrapper>
    </>
  )
}

const StyledWrapper = styled.div`
  .form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 350px;
    padding: 20px;
    border-radius: 20px;
    position: relative;
    background-color: #1a1a1a;
    color: #fff;
    border: 1px solid #333;
  }
    .title {
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -1px;
    position: relative;
    display: flex;
    align-items: center;
    padding-left: 30px;
    color: #00bfff;
  }

  .title::before {
    width: 18px;
    height: 18px;
  }

    .title::after {
    width: 18px;
    height: 18px;
    animation: pulse 1s linear infinite;
  }

  .title::before,
  .title::after {
    position: absolute;
    content: "";
    height: 16px;
    width: 16px;
    border-radius: 50%;
    left: 0px;
    background-color: #00bfff;
  }

  .message {
    font-size: 14.5px;
    color: rgba(255, 255, 255, 0.7);
  }

  .flex {
    display: flex;
    width: 100%;
    gap: 6px;
  }

  .form label {
    position: relative;
  }

  .form label .input {
    background-color: #333;
    color: #fff;
    width: 100%;
    padding: 20px 05px 05px 10px;
    outline: 0;
    border: 1px solid rgba(105, 105, 105, 0.397);
    border-radius: 10px;
  }

  .form label .input + span {
    color: rgba(255, 255, 255, 0.5);
    position: absolute;
    left: 10px;
    top: 0px;
    font-size: 0.9em;
    cursor: text;
    transition: 0.3s ease;
  }

  .form label .input:placeholder-shown + span {
    top: 12.5px;
    font-size: 0.9em;
  }

  .form label .input:focus + span,
  .form label .input:valid + span {
    color: #00bfff;
    top: 0px;
    font-size: 0.7em;
    font-weight: 600;
  }

  .input {
    font-size: medium;
  }

  .submit {
    border: none;
    outline: none;
    padding: 10px;
    border-radius: 10px;
    color: #fff;
    font-size: 16px;
    transform: .3s ease;
    background-color: #00bfff;
  }

  .submit:hover {
    background-color: #00bfff96;
  }

  @keyframes pulse {
    from {
      transform: scale(0.9);
      opacity: 1;
    }

    to {
      transform: scale(1.8);
      opacity: 0;
    }
};
`

export default Signup;