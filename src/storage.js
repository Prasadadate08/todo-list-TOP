export const saveData = (key, value) => {
            try {
                localStorage.setItem(key, JSON.stringify(value))
            } catch (error) {
                console.error(`Save failed for "${key}":`, error)
            }
        }

export const loadData = (key) => {
    try {
        const saved = localStorage.getItem(key)
        const parsed = saved ? JSON.parse(saved) : []
        return Array.isArray(parsed) ? parsed : []
    } catch (error) {
            console.error(`Load failed for "${key}":`, error)
            return []
    }
}