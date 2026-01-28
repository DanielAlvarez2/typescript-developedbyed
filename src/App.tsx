import { useState } from 'react'

function App() {
  const [postTitle, setPostTitle] = useState<string | null>("")

  const changeTitle = ()=>{
    setPostTitle(null)
  }
  
  return (
    <>
      <h1>{postTitle}</h1>
    </>
  )
}

export default App
