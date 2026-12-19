function SearchBar({ value, onChange, onSubmit, status, onStatusChange }) {
  function handleSubmit(event) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <label htmlFor="search-input">Пошук</label>
      <input
        id="search-input"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      <label htmlFor="status-select">Статус</label>
      <select
        id="status-select"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
      >
        <option value="">Усі</option>
        <option value="alive">Живі</option>
        <option value="dead">Мертві</option>
        <option value="unknown">Невідомо</option>
      </select>

      <button type="submit">Знайти</button>
    </form>
  )
}

export default SearchBar