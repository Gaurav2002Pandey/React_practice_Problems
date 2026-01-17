import React from 'react'

const ProductList = ({name,Price}) => {
  return (
    <div>Product List
   <p> {name} -- ₹{Price}</p>

    </div>
  )
}

export default ProductList