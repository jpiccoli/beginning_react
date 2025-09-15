import { Fragment } from 'react';
import { useState } from 'react'

// Modified: 9/14/2025

const pStyle = {
	fontSize: '24px',
	color: 'blue'
}

// Passing data with props (p.29)
function ParentComponent() {
	return <ChildComponent name="John"/>
}

function ChildComponent(props) {
	return <p>Hello World! My name is {props.name}</p>
}

// Passing down multiple props (p. 30)
function ParentComponent1() {
	return (
		<ChildComponent1
			name="John"
			age={29}
			hobbies={["read books", "drink coffee"]}
			occupation="Software Engineer"
		/>
	)
}

function ChildComponent1(props) {
	//return <p>Age = {props.age}</p>
	return (
		<>
			<p>Name = {props.name}</p>
			<p>Age = {props.age}</p>
		</>
	)
}

// Passing a function in props (p.30)
function ParentComponent2() {
	function salutations() {
		return "Hello To You!"
	}
	
	return <ChildComponent2 salutations={salutations} />
}

function ChildComponent2(props) {
	return <p>{props.salutations()}</p>
}

// States in React (p. 32)
function ParentComponent3() {
	const [name, setName] = useState('John')
	
	return ( 
		<>
			<h1>Hello {name}!</h1>
			<button onClick={() => setName('Mark')}>Change name</button>
		</>
	)
}

// Passing state to a child component (p.33)
function ParentComponent4(){
	const [name, setName] = useState('John')
	
	return <ChildComponent4 name={name} setName={setName}/>
}

function ChildComponent4(props) {
	return (
		<>
			<h1>Hello {props.name}</h1>
			<button onClick={() => props.setName('Steve')}>Change Name</button>
		</>
	)
}


function App() {
	// Making sense of JSX (p.26)
	// CSS (p. 38-39)
	const users = [
		{ id: 1, name: 'Nolan', role: 'Web Developer'},
		{ id: 2, name: 'John', role: 'Web Designer'},
		{ id: 3, name: 'Joan', role: 'Team Leader'},
	]
	
	return (
		<>
			<p style={pStyle}>Goodbye Cruel World!</p>
			<p style={{ color: 'red', textAlign: 'center', fontSize: '24px'}}>The currently active users list:</p>
			<ul>
			{
				users.map(function(user) {
					return (
						<li key={user.id}>
							{user.name} as the {user.role}
						</li>
					)
				})
			}
			</ul>
			<ParentComponent4 />
		</>
	)
}

export default App