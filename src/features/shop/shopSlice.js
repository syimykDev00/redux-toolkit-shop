import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    product: [],
    favorite: [],
    basket: []
}

const shopSlice = createSlice({
    name: 'shop',
    initialState,
    reducers: {

        getProduct(state, action) {
            state.product = action.payload
        },

        addToBasket(state, action) {
            const found = state.basket.find(el => el.id === action.payload.id)

            if (found) {
                found.quantity += 1
            } else {
                state.basket.push({ ...action.payload, quantity: 1 })
            }
        },

        decreaseToBasket(state, action) {
            const found = state.basket.find(el => el.id === action.payload)
            if (found && found.quantity > 1) {
                found.quantity -= 1
            }
        },

        deleteFromBasket(state, action) {
            state.basket = state.basket.filter(el => el.id !== action.payload)
        },

        addToFavorite(state, action) {
            const found = state.favorite.find(el => el.id === action.payload.id)

            if (found) {
                state.favorite = state.favorite.filter(el => el.id !== action.payload.id)
            } else {
                state.favorite.push({ ...action.payload, isLiked: true })
            }
        }
    }
})

export const {
    getProduct,
    addToBasket,
    decreaseToBasket,
    deleteFromBasket,
    addToFavorite
} = shopSlice.actions

export default shopSlice.reducer
