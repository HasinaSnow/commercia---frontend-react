import { RouterProvider } from 'react-router'
import './App.css'
import { router } from './App.router'


function App() {
  return <div className='w-screen h-screen max-w-[1440px] mx-auto'>
    <RouterProvider router={router}/>
  </div>
}

export default App
