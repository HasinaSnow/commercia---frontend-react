import { Outlet } from 'react-router'
import './App.css'

function App() {
  return <div className='w-screen h-screen max-w-[1440px] mx-auto'>
      <Outlet/>
  </div>
}

export default App
