export function formatDate(isoString:string){
    const date = new Date(isoString)
    const formatDate=new Intl.DateTimeFormat('en-EN',{
        year:'numeric',
        month:'long',
        day:'numeric'
    })
    return formatDate.format(date)
}