export const formatDate = (date: string | Date): string => {
    if (!date) return ''

    const parsedDate = new Date(date)

    if (isNaN(parsedDate.getTime())) return ''

    return parsedDate.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    })
}