import React, { useEffect } from "react";
import { usePuterStore } from "~/lib/puter";
import { useLocation, useNavigate } from "react-router";


export const meta =() =>([
    {title: "Resumind | auth"},
    {name: "description", content: "log into your account"}
])

const auth = () => {
    const {isLoading, auth}= usePuterStore();
    const location = useLocation();
    const next =location.search.split('next=')[1];
    const navigate = useNavigate();



    useEffect(() => {
        if (auth.isAuthenticated) navigate(next);
         }, [auth.isAuthenticated,next]);     //if user authenticated then go to next page
    


  return (
    <main className='bg-[url("/images/bg-auth.svg")] bg-coer min-h-screen flex items-center justify-center'>

      <div className='gradient-border shadow-lg '>
        <section className='flex flex-col gap-8 bg-white rounded-2xlp-10'>
            <div className='flex flex-col items-center text-center gap-2 '>
                <h1>Welcome</h1>
                <h2>Log in to continue your job journney</h2>
            </div>
            <div>
                {isLoading ? (
                    <button className="auth-button animate-pulse">
                        <p>signing you in..</p>
                    </button>
                ):(
                    <>
                     {auth.isAuthenticated ? (
                        <button className="auth-button" onClick={auth.signOut}>
                            <p>LogOut</p>
                        </button>
                    ) : (
                        <button className="auth-button" onClick={auth.signIn}>
                            <p>LogIn</p>
                        </button>
                    )}
                    </>

                )}
            </div>

            
        </section>
      </div>
    </main>
            )
}

export default auth;