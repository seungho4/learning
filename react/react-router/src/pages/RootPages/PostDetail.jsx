import { useEffect } from "react"
import { useParams } from "react-router-dom"

export default function PostDetail() {
  const { id } = useParams()
  
  useEffect(() => {
    
  },[id])
return <div>PostDetail {id}</div>
}