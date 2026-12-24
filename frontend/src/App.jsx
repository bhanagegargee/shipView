import { useState,useEffect } from 'react'

import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
// import './App.css'

function App() {

   const [status, setStatus] = useState('Loading...');

  useEffect(() => {
    fetch('http://localhost:3000/api/status')
      .then((res) => res.json())
      .then((data) => setStatus(data.message))
      .catch((err) => setStatus('Connection failed'));
  }, []);

  return <h1>{status}</h1>;
}

export default App
