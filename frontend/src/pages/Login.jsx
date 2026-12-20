import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import api from '../api/axios'
import { AuthContext } from '../context/AuthContext'

const Login = () => {
    const { checkAuth } = useContext(AuthContext);
    const navigate = useNavigate();

    const [error, setError] = useState("")

    async function handleSubmit(e) {

        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        const email = formData.get("email")
        const password = formData.get("password")
        try { 
            const res = await api.post("/auth/login", {
                email: email,
                password: password
            })
            navigate('/');
        } catch (error) {
            setError(error.response.data.message);
        }
        await checkAuth();
    }
  return (
    <div className=" min-h-screen flex items-center justify-center bg-base-200 p-4">

      <div className="mt-20 card bg-base-100 w-full max-w-md shadow-2xl">

        <div className="card-body">

          <h2 className="text-3xl font-bold text-center">
            Login to Account
          </h2>

          <p className="text-center text-base-content/60 mb-4">
            Sign in to get started
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">


            <fieldset className="fieldset">
              <legend className="fieldset-legend">Email Address</legend>
              <input
                type="email"
                name="email"
                className="input input-bordered w-full"
                placeholder="john@example.com"
                
                
                required
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Password</legend>
              <input
                type="password"
                name="password"
                className="input input-bordered w-full"
                placeholder="Enter password"
                
                
                
                required
              />
              
            </fieldset>

            <p className='text-red-600 font-semibold'>{error}</p>


            <button type="submit" className="btn btn-primary w-full mt-4">
              Login
            </button>

          </form>

          <div className="divider">OR</div>

          <p className="text-center text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="link link-primary font-semibold">
              Register
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login
