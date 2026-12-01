import { useState } from "react";


function AuthForm (){


    const [form,setForm]=useState({userName:"",
        password:""

    })

    const handleChange = (e) => {

        setForm({...form,[e.target.name]:e.target.value})

    }

    const handleSubmit = (e) => {
        

    }

    return(<>

        <h1>Your App to tracker your applied Job</h1>
        <h2>Job Tracker</h2>
        <h3>Sign IN</h3>
        <form onSubmit={handleSubmit}>
            <label>User Name:
                <input name="userName" type="text" onChange={handleChange} value={form.userName}></input>
            </label>
            <label>Password:
                <input name="password" type="password" onChange={handleChange} value={form.password}></input>
            </label>
            <button type="submit">Sign in</button>
            

        </form>
        <p>You don't have account yet?<a>Sign up</a></p>


    </>);
}

export default AuthForm;