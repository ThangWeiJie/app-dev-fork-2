// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Login }  from './Pages/login.tsx'
import { About } from './Pages/about.tsx'
import { Error } from './Pages/error.tsx'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
	return(
		<BrowserRouter>
			<Routes>
				<Route element={<Login/>} path='/'></Route>
				<Route element={<About/>} path='/about'></Route>
				<Route element={<Error/>} path='/err'></Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App
