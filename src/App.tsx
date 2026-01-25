import { useState, useEffect } from 'react'

function App() {
  const [recipes, setRecipes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('chicken')

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=chicken')
      .then(res => res.json())
      .then(data => {
        setRecipes(data.meals || [])
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setError('Failed to load recipes')
        setLoading(false)
      })
  }, [])

  return (
    <div className="p-4 text-center">
      <h1 className="text-3xl font-bold mb-4">Plateful</h1>

      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search meals..."
        className="border p-2 rounded w-full mb-4"
      />

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {loading ? (
        <p>Loading recipes...</p>
      ) : (
        <ul className="space-y-2">
          {recipes.map(meal => (
            <li key={meal.idMeal} className="border p-2 rounded shadow">
              {meal.strMeal}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App