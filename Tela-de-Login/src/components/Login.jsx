import { useState } from "react";
import './Login.css';

function Login() {

    return (
        <div className="container">

            <h2>Login</h2>

            <form className="formulario">

                <div className="campo">
                    <label htmlFor="username">Username:</label>
                    <input type="text" id="username" name="username" required />
                </div>

                <div className="campo">
                    <label htmlFor="pass">Password (8 characters minimum):</label>
                    <input
                        id="pass"
                        type="password"
                        name="password"
                        autoComplete="off"
                        required
                    />
                </div>

                <input className="botao" type="submit" value="Sign in" />
            </form>


        </div>
    );
}

export default Login;
