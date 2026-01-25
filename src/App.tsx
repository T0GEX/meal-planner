import { useState, useEffect } from 'react'

function App() {
  const [recipes, setRecipes] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('chicken')
  const [searchTerm, setSearchTerm] = useState('chicken')

  const fetchRecipes = (search: string) => {
    setLoading(true)
    setError(null)

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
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
  }

  useEffect(() => {
    fetchRecipes(query)
  }, [])

  return (
    <div className="p-4 max-w-xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-4">Plateful</h1>

      <form
        className="flex gap-2 mb-4"
        onSubmit={e => {
          e.preventDefault()
          setQuery(searchTerm)
          fetchRecipes(searchTerm)
        }}
      >
        <input
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search meals..."
          className="border p-2 rounded w-full mb-4"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 rounded"
        >
          Search
        </button>
      </form>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {loading ? (
        <p>Loading recipes...</p>
      ) : (
        <ul className="space-y-2">
          {recipes.map(meal => (
            <li
              key={meal.idMeal}
              className="border rounded shadow overflow-hidden"
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full h-48 object-cover"
              />
              <div className="p-3">
                <h2 className="font-semibold">{meal.strMeal}</h2>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App