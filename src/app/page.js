"use client"

import { useEffect, useState } from "react"
import {io} from 'socket.io-client'

const socket =io('https://socketio-backend-production-bea6.up.railway.app/')
export default function Home() {
  const [data,setData]=useState([])
  // const [message,setMessage]=useState([])
  const [myname,setMyname]=useState('')

  useEffect(()=>{
    socket.on('chat',(msg)=>{
      // if(msg.name!==myname){
        
      // }
      setData((prev)=>[...prev,msg])
    })
    return ()=>{
      socket.off('chat')
    }
  },[])

 const name=(e)=>{
  e.preventDefault()
  const name =e.target.myname.value
  setMyname(name)
  e.target.reset()
 }
  const click=(e)=>{
    e.preventDefault()
    const text=e.target.name.value
    if(!text.trim()) return
    const msgObj={name:myname,text:text}
    setData((prev)=>[...prev,msgObj])
    socket.emit('chat',msgObj)
    e.target.reset()
  }
  return (
    <main className="w-[100%] lg:w-[50%] h-[100vh] lg:h-[80vh] border-2 border-blue-500 flex flex-col mx-auto">
        <h1 className="text-center font-bold text-2xl text-white  py-4 bg-blue-500">Messanger APP</h1>
        {/* name section */}
        <div className="">
        <form onSubmit={name} className="flex mt-auto">
          <input
            type="text"
            id="id"
            name="myname"
            placeholder="Enter your Name"
            className="w-[85%] border border-t-blue-500  py-3 px-5 outline-none	bg-transparent"
          />
          <button className="w-[15%] mb-auto inline-flex items-center justify-center px-8 py-3 font-sans font-semibold tracking-wide text-white bg-blue-500 ">
            Send
          </button>
        </form>
          </div>       

        {/* message section */}
        <div className="max-h-[80%] overflow-auto">
          <div className="w-[100%]">
            {
              data.map((msg,index)=><div key={index} className={` pl-2 mt-4 py-1 w-fit max-w-[100%] text-white px-2 rounded-lg ${msg.name===myname?'ml-auto mr-1 bg-blue-500':' ml-1 bg-slate-600'}`}>{`${msg.name===myname ? `${msg.text}`:`${msg.name} : ${msg.text}`}`}</div>)
            }
          </div>
        </div>

        {/* input section */}
        <form onSubmit={click} className="flex mt-auto">
          <input
            type="text"
            id="id"
            name="name"
            placeholder="Type A Message"
            className="w-[85%] border border-t-blue-500  py-3 px-5 outline-none	bg-transparent"
          />
          <button className="w-[15%] mb-auto inline-flex items-center justify-center px-8 py-3 font-sans font-semibold tracking-wide text-white bg-blue-500 ">
            Send
          </button>
        </form>
    </main>
  );
}
