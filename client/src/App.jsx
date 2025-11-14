import { useState } from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import TestController from './modules/test/test.controller'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav className='navbar navbar-expand-lg bg-body-tertiary' >
        <div className='container-fluid'>
          <a href="" className='navbar-brand'>ADJ-Demo</a>
          <div className='collapse navbar-collapse'>
            <ul className='navbar-nav'>
              <li className='navbar-item'>
                <a href="" className='nav-link active'>Home</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className='container mt-4'>
        <h2>Inicio</h2>
        <hr />
        <button onClick={() => TestController.callToAPI()} className='btn btn-success'>Llamar a mi API</button>
      </div>
    </>
  )
}

export default App
