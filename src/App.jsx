import './App.css'
import Navbar from './nav'
import hero from './hero'
import categories from './categories'



function App() {
  return (
    <>
        <Navbar/>
        <div className='topbar'>
          <Navbar/>
        </div>
      <hero/>
      <categories/>
    </>
  )
}

export default App
