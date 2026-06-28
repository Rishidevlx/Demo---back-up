import { useRef } from "react";
import {useForm} from "react-hook-form";


const Form2 = () => {

    console.log("rendering Hook")



    const {register , handleSubmit} = useForm();

    const submit = (data)=>{
        
        console.log(data)

    }
  return (

    <div>
        <form onSubmit={handleSubmit(submit)}>

            <input type="text"
            placeholder="User name"
            {...register("Uname")}
            />

            <input type="email"
            placeholder="enter email"
            {...register("email")}
            />

            <input type="password"
            placeholder="enter password"
            {...register("pass")}
            />

            <button type="submit"> Submit </button>

        </form>

    </div>
  )
}

export default Form2