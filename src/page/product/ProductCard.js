import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FaTrash } from 'react-icons/fa'
import { BsBasket, BsFillHeartFill } from 'react-icons/bs'
import { addToBasket, addToFavorite } from '../../features/shop/shopSlice'

const ProductCard = ({ product }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { favorite, basket } = useSelector(state => state.shop)

    const foundFavorite = favorite.some(el => el.id === product.id)
    const foundProduct = basket.some(el => el.id === product.id)

    return (
        <div className="card mb-4">
            <img
                src={product.image}
                className="card-img-top"
                alt={product.title}
                style={{ height: '400px', objectFit: 'cover' }}
            />

            <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{product.description}</p>
                <p className="fw-bold">Цена: {product.price}</p>

                <div className="d-flex align-items-center gap-2">
                    <button
                        className={`btn ${foundFavorite ? 'btn-danger' : 'btn-outline-danger'}`}
                        onClick={() => dispatch(addToFavorite(product))}
                    >
                        {foundFavorite ? <FaTrash /> : <BsFillHeartFill />}
                    </button>

                    {
                        foundProduct ? (
                            <button
                                className="btn btn-dark"
                                onClick={() => navigate('/basket')}
                            >
                                перейти в <BsBasket />
                            </button>
                        ) : (
                            <button
                                className="btn btn-warning"
                                onClick={() => dispatch(addToBasket(product))}
                            >
                                добавить в <BsBasket />
                            </button>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default ProductCard
