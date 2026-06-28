import React, { useRef } from 'react'
import {Formik, Form , Field} from "formik"

const Form1 = ({name}) => {

    console.log("render");


  return (

<div >

    <div>

        <h1>{name} please Login  </h1>


    <Formik initialValues={{
        username: "",
        email: "",
        password: "" 
    }}
    onSubmit={(values)=>{
        console.log(values);
    }}
    
    >
        
        <Form >
            <Field type="text"
             name="username" 
             placeholder="Enter your username"
             />
            <Field type="email"
             name="email"
             placeholder="Enter your email" 
             />
            <Field type="password" 
            name="password" 
            placeholder="Enter your password"
            />

            <button type='submit'>Login</button>


        </Form>
        
    </Formik>

            </div>
        </div>
  )
}

export default Form1