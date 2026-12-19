import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Pagination from './Pagination.jsx'

describe('Pagination', () => {
  it('блокує кнопку "Назад" на першій сторінці і викликає onNext', async () => {
    const user = userEvent.setup()
    const onNext = vi.fn()
    render(<Pagination page={1} totalPages={3} onPrev={() => {}} onNext={onNext} />)

    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Вперед' }))
    expect(onNext).toHaveBeenCalledTimes(1)
  })

  it('блокує кнопку "Вперед" на останній сторінці', () => {
    render(<Pagination page={3} totalPages={3} onPrev={() => {}} onNext={() => {}} />)

    expect(screen.getByRole('button', { name: 'Вперед' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Назад' })).toBeEnabled()
  })
})