import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'
import { fetchCharacters } from './api/characters.js'

vi.mock('./api/characters.js', () => ({
  fetchCharacters: vi.fn(),
}))

function makeData(pages = 2) {
  return {
    info: { count: 40, pages, next: null, prev: null },
    results: [
      { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'rick.png' },
      { id: 2, name: 'Morty Smith', status: 'Alive', species: 'Human', image: 'morty.png' },
    ],
  }
}

describe('App', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('показує індикатор завантаження, а потім картки', async () => {
    fetchCharacters.mockResolvedValue(makeData())
    render(<App />)

    expect(screen.getByText('Завантаження...')).toBeInTheDocument()

    const cards = await screen.findAllByRole('article')
    expect(cards).toHaveLength(2)
    expect(screen.queryByText('Завантаження...')).not.toBeInTheDocument()
  })

  it('пошук за кнопкою "Знайти" надсилає запит з іменем', async () => {
    const user = userEvent.setup()
    fetchCharacters.mockResolvedValue(makeData())
    render(<App />)
    await screen.findAllByRole('article')

    await user.type(screen.getByLabelText('Пошук'), 'rick')
    await user.click(screen.getByRole('button', { name: 'Знайти' }))

    await waitFor(() =>
      expect(fetchCharacters).toHaveBeenLastCalledWith({ name: 'rick', status: '', page: 1 })
    )
  })

  it('пошук працює після натискання Enter', async () => {
    const user = userEvent.setup()
    fetchCharacters.mockResolvedValue(makeData())
    render(<App />)
    await screen.findAllByRole('article')

    await user.type(screen.getByLabelText('Пошук'), 'morty{Enter}')

    await waitFor(() =>
      expect(fetchCharacters).toHaveBeenLastCalledWith({ name: 'morty', status: '', page: 1 })
    )
  })

  it('зміна фільтра оновлює список', async () => {
    const user = userEvent.setup()
    fetchCharacters
      .mockResolvedValueOnce(makeData())
      .mockResolvedValueOnce({
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [
          { id: 3, name: 'Birdperson', status: 'Dead', species: 'Alien', image: 'bird.png' },
        ],
      })
    render(<App />)
    await screen.findAllByRole('article')

    await user.selectOptions(screen.getByLabelText('Статус'), 'dead')

    expect(await screen.findByText('Birdperson')).toBeInTheDocument()
    expect(screen.queryByText('Rick Sanchez')).not.toBeInTheDocument()
    expect(fetchCharacters).toHaveBeenLastCalledWith({ name: '', status: 'dead', page: 1 })
  })

  it('"Назад" заблокована на першій сторінці, "Вперед" змінює сторінку', async () => {
    const user = userEvent.setup()
    fetchCharacters.mockResolvedValue(makeData(2))
    render(<App />)
    await screen.findAllByRole('article')

    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Вперед' }))

    expect(await screen.findByText('Сторінка 2 з 2')).toBeInTheDocument()
    expect(fetchCharacters).toHaveBeenLastCalledWith({ name: '', status: '', page: 2 })
  })

  it('порожній результат показує повідомлення', async () => {
    fetchCharacters.mockResolvedValue({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    })
    render(<App />)

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument()
  })

  it('помилка мережі показує alert, а "Повторити" повторює запит', async () => {
    const user = userEvent.setup()
    fetchCharacters
      .mockRejectedValueOnce(new Error('Помилка мережі'))
      .mockResolvedValueOnce(makeData())
    render(<App />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Повторити' }))

    expect(await screen.findAllByRole('article')).toHaveLength(2)
    expect(fetchCharacters).toHaveBeenCalledTimes(2)
  })
})