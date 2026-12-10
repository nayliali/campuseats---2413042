import { useLocalStorage } from '../hooks/useLocalStorage.js' // custom hook to store sort preference in local storage
import MenuItemCard from './MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'
import { sortItems } from '../features.js'
import { useMemo } from 'react'

function MenuList({ items }) { 
    const { addToCart } = useCart()
    const [sortBy, setSortBy] = useLocalStorage('sortBy', 'default')

    const sortedItems = useMemo(() => {
        return sortItems(items, sortBy)
    }, [items, sortBy])

    
    if (items.length === 0) {
        return <p className="muted">No items on this menu yet.</p>
    }

    return (
        //sort dropdown 
        <div>
            <div style={{ marginBottom: '15px' }}>
                <label htmlFor="sort-menu" style={{ marginRight: '10px' }}>Sort by: </label>
                <select id="sort-menu" value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: '5px'}}>
                    <option value="default">Default</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="popular">Popular</option>
                </select>
            </div>

            <div className="grid">
                {sortedItems.map((item) => (
                    <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
                ))}
            </div>
        </div>
    )
}

export default MenuList
