// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Login }  from './Pages/login.tsx'
import { About } from './Pages/about.tsx'
import { Error } from './Pages/error.tsx'
import { MainLayout } from './Layouts/layout.tsx';
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './Components/AuthContext.tsx';

function App() {
	return(
		<AuthProvider>
		<BrowserRouter>
			<Routes>
				<Route element={<Login/>} path='/'></Route>
				<Route element={<Error/>} path='/err'></Route>
				<Route element={<MainLayout/>} path='/main'>
					<Route element={<About/>} path='about'></Route>
				</Route>
			</Routes>
		</BrowserRouter>
		</AuthProvider>
	);
}

export default App
