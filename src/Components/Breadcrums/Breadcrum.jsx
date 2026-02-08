import React from 'react'
import './Breadcrum.css'
import arrow_icon from '../Assets/breadcrum_arrow.png'

const Breadcrum = ({ product }) => {
  return (
    <div className="breadcrumb">
      Home <img src={arrow_icon} alt="" />

      Shop <img src={arrow_icon} alt="" />

      {product.category === "men" && <>Men <img src={arrow_icon} alt="" /></>}
      {product.category === "women" && <>Women <img src={arrow_icon} alt="" /></>}
      {product.category === "kid" && <>Kids <img src={arrow_icon} alt="" /></>}

      {product.name}
    </div>
  )
}

export default Breadcrum
