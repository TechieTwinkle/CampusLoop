import { navigate } from '../router'
import { useData } from '../context/DataContext'

export function useTagNavigation() {
  const { setHomeQuery } = useData()
  return (tag) => {
    setHomeQuery(`#${tag}`)
    navigate('/app/home')
  }
}
