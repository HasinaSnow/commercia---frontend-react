import { Outlet } from 'react-router'
import './App.css'
import { ThemeProvider } from './layout/hooks/useTheme'

function App() {
  return (
    <ThemeProvider defaultTheme='dark' storageKey="vite-ui-theme">
      <div className='w-screen h-screen max-w-[1440px] mx-auto'>
        <Outlet/>
      </div>
    </ThemeProvider>
  )
}

export default App
