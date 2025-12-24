import { useSelector } from 'react-redux'
import BasketTable from './basketTable'

const Basket = () => {
    const { basket } = useSelector(state => state.shop)

    return (
        <div className="container mt-5">
            <table className="table table-bordered align-middle text-center">
                <thead className="table-dark">
                <tr>
                    <th>Product</th>
                    <th>Image</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Delete</th>
                </tr>
                </thead>
                <tbody>
                {basket.map(el => (
                    <BasketTable key={el.id} el={el} />
                ))}
                </tbody>
            </table>
        </div>
    )
}

export default Basket
