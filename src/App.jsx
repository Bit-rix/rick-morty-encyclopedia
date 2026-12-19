import { useEffect, useState } from 'react'
import { fetchCharacters } from './api/characters.js'
import SearchBar from './components/SearchBar.jsx'
import CharacterList from './components/CharacterList.jsx'
import Pagination from './components/Pagination.jsx'

function App() {
  const [nameInput, setNameInput] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })

  const key = `${name}|${status}|${page}|${attempt}`
  const loading = result.key !== key

  useEffect(() => {
    let cancelled = false

    fetchCharacters({ name, status, page })
      .then((data) => {
        if (!cancelled) setResult({ key, data, error: null })
      })
      .catch((err) => {
        if (!cancelled) setResult({ key, data: null, error: err.message })
      })

    return () => {
      cancelled = true
    }
  }, [key, name, status, page])

  const characters = result.data ? result.data.results : []
  const totalPages = result.data ? result.data.info.pages : 1

  function handleSearch() {
    setName(nameInput)
    setPage(1)
  }

  function handleStatusChange(value) {
    setStatus(value)
    setPage(1)
  }

  return (
    <div className="app">
      <h1>Енциклопедія персонажів</h1>

      <SearchBar
        value={nameInput}
        onChange={setNameInput}
        onSubmit={handleSearch}
        status={status}
        onStatusChange={handleStatusChange}
      />

      {loading && <p>Завантаження...</p>}

      {!loading && result.error && (
        <div role="alert">
          <p>{result.error}</p>
          <button onClick={() => setAttempt((a) => a + 1)}>Повторити</button>
        </div>
      )}

      {!loading && !result.error && characters.length === 0 && <p>Нічого не знайдено</p>}

      {!loading && !result.error && characters.length > 0 && (
        <CharacterList characters={characters} />
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPrev={() => setPage((p) => p - 1)}
        onNext={() => setPage((p) => p + 1)}
      />
    </div>
  )
}

export default App