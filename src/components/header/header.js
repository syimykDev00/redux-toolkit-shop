import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/">Online shop 👔</Link>

                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Product</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/favorite">Favorite</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/basket">Basket</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Header
