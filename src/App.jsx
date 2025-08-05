import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CourseList from './Components/CourseList'
import TrainerCard from './Components/TrainerCard '
import ContactFooter from './Components/CourseList'
import FooterContact from './Components/FooterContact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CourseList />
      <TrainerCard />
      <FooterContact />

    </>
  )
}

export default App
