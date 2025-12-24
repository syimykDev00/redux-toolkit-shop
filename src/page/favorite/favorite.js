import { useSelector } from 'react-redux'
import ProductCard from '../product/ProductCard';

const Favorite = () => {
    const { favorite } = useSelector(state => state.shop)

    return (
        <div className="container mt-5">
            <div className="row">
                {favorite.map(el => (
                    <div className="col-md-4" key={el.id}>
                        <ProductCard product={el} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Favorite
