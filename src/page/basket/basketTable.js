import { useDispatch } from 'react-redux'
import { AiOutlineMinus, AiOutlinePlus } from 'react-icons/ai'
import { BsFillTrashFill } from 'react-icons/bs'
import {
    addToBasket,
    decreaseToBasket,
    deleteFromBasket
} from '../../features/shop/shopSlice'

const BasketTable = ({ el }) => {
    const dispatch = useDispatch()

    return (
        <tr>
            <td>{el.title}</td>

            <td>
                <img src={el.image} alt="" width={60} />
            </td>

            <td>
                <button
                    className="btn btn-sm btn-outline-dark me-2"
                    onClick={() => dispatch(addToBasket(el))}
                >
                    <AiOutlinePlus />
                </button>

                <span>{el.quantity}</span>

                <button
                    className="btn btn-sm btn-outline-dark ms-2"
                    onClick={() => dispatch(decreaseToBasket(el.id))}
                >
                    <AiOutlineMinus />
                </button>
            </td>

            <td>{el.price * el.quantity}</td>

            <td>
                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => dispatch(deleteFromBasket(el.id))}
                >
                    <BsFillTrashFill />
                </button>
            </td>
        </tr>
    )
}

export default BasketTable
