export const parseGb = (bytes)=>{
    return (bytes / 1024 ** 3).toFixed(2)
}