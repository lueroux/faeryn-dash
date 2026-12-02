import { useEffect } from 'react'
import { useSessions } from '../context/SessionsContext'
import { BRAND_NAME } from './BrandLogo'

const BASE_TITLE = BRAND_NAME

export function TabTitle() {
  const { sessions } = useSessions()
  const count = sessions.length

  useEffect(() => {
    document.title = count > 0
      ? `${BASE_TITLE} | ${count} stream${count === 1 ? '' : 's'}`
      : BASE_TITLE
    return () => { document.title = BASE_TITLE }
  }, [count])

  return null
}
