import { describe, it, expect } from 'vitest'
import { sortItems } from './features.js'

describe('sortItems', () => {
  // Fake data for testing
  const mockItems = [
    { id: 1, name: 'B', price: 10, popularity: 50 },
    { id: 2, name: 'A', price: 5, popularity: 100 },
    { id: 3, name: 'C', price: 15, popularity: 20 }
  ]

  it('sorts by price ascending (lowest first)', () => {
    const result = sortItems(mockItems, 'price-low')
    
    expect(result[0].price).toBe(5)
    expect(result[1].price).toBe(10)
    expect(result[2].price).toBe(15)
  })

  it('sorts by popularity descending (highest first)', () => {
    const result = sortItems(mockItems, 'popular')
    
    expect(result[0].popularity).toBe(100)
    expect(result[1].popularity).toBe(50)
    expect(result[2].popularity).toBe(20)
  })

  it('does not change the original input array', () => {
    const originalCopy = [...mockItems]
    
    // Run the sort function
    sortItems(mockItems, 'price-low')
    
    // Expect the original array to be unchanged
    expect(mockItems).toEqual(originalCopy)
  })
})