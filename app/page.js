'use client'
import Image from "next/image";
import { Login } from "./Login/main/Login";
import { Router, useRouter } from "next/navigation";


export default function Home() {
  const router = useRouter()
  return (
    <main className="h-screen bg-linear-to-r from-cyan-500 to-blue-500 ">
      <button onClick={()=>{router.push('/Login')}}>Click</button>
      <h1>This is Home Page</h1>
      {/* <Login isvisible = {true}/> */}
      {/* <For isvisible = {true}/> */}
    </main>
  );
}
