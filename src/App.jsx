import React from 'react'
import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'

const App = () => {
  const users = [
    {
      img : "https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      tag:"Satisfied"
    },
    {
      img : "https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      tag:"Underserved"
    },
    {
      img : "https://plus.unsplash.com/premium_photo-1681074963522-00ca908dce4e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      tag:"Underbanked"
    },
    {
      img : "https://plus.unsplash.com/premium_photo-1661634136642-7a4d16900f84?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      tag:" Joinmeeting"
    },
    {
      img : "https://plus.unsplash.com/premium_photo-1670884442927-e647436e12ff?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      intro: "",
      tag:" Average"
    }
  ]


  return (
    <>
    <Section1 users = {users} /> 
    <Section2 /> 
    </>
  )
}

export default App