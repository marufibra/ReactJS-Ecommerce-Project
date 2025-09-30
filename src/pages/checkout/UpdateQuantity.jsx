
import axios from "axios"
import { useState } from "react"

export function UpdateQuantity({ cartItem, loadCart }) {
    const [cartQuantity, setCartQuantity] = useState(cartItem.quantity)
    const [editing, setEditing] = useState(false)
    const updateQty = (event) => {
        setCartQuantity(event.target.value)

    }


    const saveCart = async () => {
        await axios.put(`/api/cart-items/${cartItem.productId}`, {
            'quantity': Number(cartQuantity)
        })
        setEditing(false)
        loadCart();
    }
    const showUpdate = () => {
        setEditing(true)
    }
    
    return (
        <>
        Quantity:
            {editing ?
            
                <span className="update-quantity-link2 link-primary">
                    <input type="number" value={cartQuantity} onChange={updateQty} style={{ width: 35 }} /> <span onClick={saveCart}>Save</span>
                </span>
                :
                <>
                    <span>
                         <span className="quantity-label">{cartItem.quantity}</span>
                    </span>
                    <span className="update-quantity-link link-primary" onClick={showUpdate}>
                        Update
                    </span>
                </>
            }


        </>
    )
}