export const saveData = (key, value) => {localStorage.setItem(key, JSON.stringify(value))}

export const loadData = (key) => {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : []
}