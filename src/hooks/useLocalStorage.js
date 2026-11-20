//useEffect-> for the writing to local storage when the value changes, set item in local storage with the key and value
//useState -> for the state of the value in local storage, get the initial value from local storage or use the initialValue if not found

import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key)
            return saved !== null ? JSON.parse(saved) : initialValue
        } catch {
            return initialValue
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value))
        } catch {
        // storage full or blocked: keep working
        }
    }, [key, value])
    return [value, setValue]
}