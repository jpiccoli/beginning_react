import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
	<div className='container'>
	  <h1>React Wizard Form</h1>
	  <p>Step {currentStep}</p>
	
	  <form>
	    <Step1 />
	    <Step2 />
	    <Step3 />
	  </form>
	</div>
  );
}	

function Step1() {
	return <h1>Step 1 Component</h1>;
}

function Step2() {
	return <h1>Step 2 Component</h1>;
}

function Step3() {
	return <h1>Step 3 Component</h1>;
}

export default App;
