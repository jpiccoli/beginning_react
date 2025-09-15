import { Fragment } from 'react';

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
						<li>{user.name} as the {user.role}</li>
					)
				})
			}
			</ul>
		</>
	)
}

export default App