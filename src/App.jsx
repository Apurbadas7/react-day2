import { useState } from 'react'
import './App.css'

// Import the exercise components
import Dashboard from './components/Dashboard'
import Counter from './components/Counter'
import SearchBar from './components/SearchBar'
import SecretMessage from './components/SecretMessage'
import TodoList from './components/TodoList'
import AutoFocusForm from './components/AutoFocusForm'

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>React Core Concepts: Exercises</h1>
        <p>A compilation of 6 React fundamentals exercises.</p>
      </header>

      <main>
        {/* Exercise 1 */}
        <Dashboard />

        {/* Exercise 2 */}
        <Counter />

        {/* Exercise 3 */}
        <SearchBar />

        {/* Exercise 4 */}
        <SecretMessage />

        {/* Exercise 5 */}
        <TodoList />

        {/* Exercise 6 */}
        <AutoFocusForm />
      </main>
    </div>
  )
}

export default App
