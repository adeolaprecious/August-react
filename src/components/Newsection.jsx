import React, {useState} from 'react'

const Newsection = () => {

  const [myAge, setmyAge ] = useState(25);
  const [myName, setMyName ] = useState("Adeola Precious");

  // let myName = " Adeola Precious";
  let myCountry = "Nigeria";
  // let myAge = 25
  let myHobby = "Coding";

  const increaseAge = () => {
    // myAge ++;
    // console.log(`I am ${myAge} today`);
    // document.getElementById("show2").innerHTML = `My age is now ${myAge}`;
    setmyAge(myAge + 1);
    console.log(myAge);
    setMyName("Precious Adeola");
  }

  const clickMe = (num) => {
    // console.log('Here i am', num);
    let display = `${num} is already here`
    console.log(display);
    document.getElementById("show").innerHTML = display;
  }

  return (
    <>
      <div className='container bg-body-secondary shadow w-50 mx-aut0 text-center my-2 py-2'>
        <h1>my name is {myName}</h1>
        <h2>I am native of {myCountry}</h2>
        <h2>I am {myAge} years old</h2>
        <h2>I love {myHobby}</h2>
        <button onClick={increaseAge} className='btn btn-outline-secondary w-25 mx-auto'>My Birthday</button>
        <button onClick={() => clickMe(12)} className='btn btn-outline-secondary w-25 mx-auto'>Check</button>
        <div id="show"></div>
        <div id="show2"></div>
        <p>{Math.random()}</p>
      </div>
    </>
  )
}

export default Newsection