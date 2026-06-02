import React, { useState } from "react";

import API from "../api/axios";

import { useNavigate }
from "react-router-dom";

function Signup() {

  const [name,setName] =
    useState("");

  const [email,setEmail] =
    useState("");

  const [password,setPassword] =
    useState("");

  const navigate = useNavigate();

  const handleSignup = async(e)=>{

    e.preventDefault();

    try {

      await API.post("/register",{

        name,
        email,
        password

      });

      alert("User Registered");

      navigate("/login");

    } catch (error) {

      console.log(error.response?.data);

    }

  }

  return(

    <form onSubmit={handleSignup}>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e)=>
          setName(e.target.value)
        }
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e)=>
          setPassword(e.target.value)
        }
      />

      <button>
        Signup
      </button>

    </form>

  )

}

export default Signup;