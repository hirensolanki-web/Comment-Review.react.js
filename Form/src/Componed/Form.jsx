import React, { useState } from 'react'

const Form = () => {

    const [name,setname] = useState("")
    const [Password,setpassword] = useState("")
    const [email,setemail] = useState("")
    const [gender,setgender] = useState("")
    const [city,setcity] = useState("")
    const [married,isMarried] = useState(false)
     

      let info = {
    name : name , 
    Password :Password,
    email : email,
    gender: gender,
    married : married ? "married" : "single ",
    city:city

    
       }

     

      function handelsub(e){
        e.preventDefault()
               console.log(info)
      }

  return (
   <>
   
     <form  onSubmit={(e)=>handelsub(e)}>

       <p>Username</p>
       <input type="text" placeholder='Enter Username' onChange={(e) =>setname(e.target.value)} />

       <p>Password</p>
       <input type="Password" placeholder='Enter Password' onChange={(e) =>setpassword(e.target.value)} />

       <p>Email</p>
       <input type="Email" placeholder='Enter email' onChange={(e) =>setemail(e.target.value)} />
       
       <p>Gender</p>
       <input type="radio"  name='gender' value={'male'} onChange={(e) => setgender(e.target.value)}/> Male
       <input type="radio"  name='gender' value={'female'} onChange={(e) => setgender(e.target.value)} /> Female

      <p>is_married</p>
      <input type="checkbox" onChange={()=>isMarried(true)} />


       <br /><br />

      <select name="" id="" onChange={(e) =>setcity(e.target.value)}>
        <option value="Ahemdabad"  name="ahhh"> Ahemdabad</option>
         <option value="Surat" name="ahhh"> Surat</option>
      </select>

      <br /><br />


   <input type="submit" />
     </form>
   </>
  )
}

export default Form