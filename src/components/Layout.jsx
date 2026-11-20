//outlet -> placeholder that renders the matched child route component, how nested routes work in react-router.
// <> fragment -> allows you to group a list of children without adding extra nodes to the DOM.

import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

function Layout() {
    return (
        <>
            <Header />
            <main className="container">
                <Outlet />
            </main>
            <Footer />
        </>
    )
}
export default Layout
