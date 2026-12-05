"use client"

import { useEffect, useState } from "react"

import Register from "@modules/account/components/register"
import Login from "@modules/account/components/login"

export enum LOGIN_VIEW {
  SIGN_IN = "sign-in",
  REGISTER = "register",
}

const LoginTemplate = () => {
  const [currentView, setCurrentView] = useState("sign-in")
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("view") === "register") setCurrentView("register")
  }, [])

  return (
    <div className="cp-surface mx-auto my-10 flex w-full max-w-lg justify-center p-7 sm:p-10">
      {currentView === "sign-in" ? (
        <Login setCurrentView={setCurrentView} />
      ) : (
        <Register setCurrentView={setCurrentView} />
      )}
    </div>
  )
}

export default LoginTemplate
