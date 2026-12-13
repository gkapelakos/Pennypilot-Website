import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  const { hash } = useLocation()

  // Old URLs redirect to /#section, which the browser won't scroll to by itself.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <>
      <Header />
      <main id="top">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
