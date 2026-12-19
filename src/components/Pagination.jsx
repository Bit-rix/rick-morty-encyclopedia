import { getPageRange } from '../utils/getPageRange.js'

function Pagination({ page, totalPages, onPrev, onNext }) {
  const range = getPageRange(page, totalPages)

  return (
    <div className="pagination">
      <button onClick={onPrev} disabled={!range.hasPrev}>
        Назад
      </button>
      <span>
        Сторінка {range.page} з {range.total}
      </span>
      <button onClick={onNext} disabled={!range.hasNext}>
        Вперед
      </button>
    </div>
  )
}

export default Pagination