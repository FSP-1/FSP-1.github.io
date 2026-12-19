import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { locales } from '../src/domain'
import { Projects } from '../src/features/Projects'

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
  })
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it('renders project controls and combines filters through the component', async () => {
  render(<Projects copy={locales.en} onExplore={() => {}} />)
  fireEvent.click(screen.getByRole('button', { name: 'Mobile' }))
  expect(screen.getByRole('heading', { name: 'Daymark' })).toBeTruthy()
  await waitFor(() => expect(screen.queryByRole('heading', { name: 'AlmeríaRuta' })).toBeNull())

  fireEvent.change(screen.getByRole('combobox', { name: 'Technology' }), { target: { value: 'Ansible' } })
  expect(screen.getByRole('status').textContent).toBe('No projects match these filters.')
})
