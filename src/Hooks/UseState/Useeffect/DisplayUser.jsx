import React,{useState,useEffect} from 'react'

function DisplayUser() {
    const[data, setDate]=useState([]);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>console.log(data))
    })
  return (
    <>
        <h2>DisplayUser</h2>
        <table border={2}>
          <thead>
            <tr></tr>
          </thead>
    </>
  )
}

export default DisplayUser;