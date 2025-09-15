import { Fragment } from 'react';

function ParentComponent() {
	return <ChildComponent name="John"/>
}

function ChildComponent(props) {
	return <p>Hello World! My name is {props.name}</p>
}

function App() {
	const users = [
		{ id: 1, name: 'Nolan', role: 'Web Developer'},
		{ id: 2, name: 'John', role: 'Web Designer'},
		{ id: 3, name: 'Joan', role: 'Team Leader'},
	]
	
	return (
		<>
			<p>The currently active users list:</p>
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
			<ParentComponent />
		</>
	)
}

export default App