import React, { createContext, useState } from 'react';
import all_product from '../Components/Assets/all_product.js';

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < all_product.length + 1; index++) {
    cart[index] = 0;
  }
  return cart;
};

const ShopContextProvider = (props) => {
  const [cartItems, setcartItems] = useState(getDefaultCart());

  const addToCart = (itemId) => {
    setcartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
  };

  const removeFromCart = (itemId) => {
    setcartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = all_product.find(
          (product) => product.id === Number(item)
        );
        totalAmount += itemInfo.new_price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = () => {
    let totalItem = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItem += cartItems[item];
      }
    }
    return totalItem;
  };

  const contextvalue = {
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalCartItems,
  };

  return (
    <ShopContext.Provider value={contextvalue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;


// import React, {createContext, useState} from 'react'
// import all_product from '../Components/Assets/all_product.js';
// export const ShopContext = createContext(null);
// const getDefaultCart = ()=>{
//     let cart= {};
//     for (let index = 0; index < all_product.length+1; index++){
//         cart[index] = 0;
//     }
//     return cart;
// }

// const ShopContextProvider = (props) => {

//  const [cartItems,setcartItems] = useState(getDefaultCart());

    
 
// const addToCart = (itemId) =>{
//     setcartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}));
//     console.log(cartItems);
// }

//    const removeFromCart = (itemId) =>{
//     setcartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
// } 
//   const getTotalCartAmount = () =>{
//     let totalAmount = 0;
//     for(const item in cartItems){
//         if(cartItem[item]>0)
//         {
//             let itemInfo = all_product.find((product)=>product.id===Number(item))
//             totalAmount += itemInfo.new_price * cartItem[item];
//         }
//         return totalAmount;
//     }

//     const getTotalCartItems = () => {
//         let totalitem = 0;
//         for(const item in cartItems)
//         {
//             if(cartItems[item]>0)
//             {
//                 totalItem+= cartItems[item];
//             }
//         }
//     }
//     return totalItem;
//   }
// const contextvalue = {getTotalCartItems,getTotalCartAmount, all_product,cartItems,addToCart,removeFromCart};
//     return (
//         <ShopContext.Provider value={contextvalue}>
//             {props.children}
//         </ShopContext.Provider>
//     )
// }


// export default ShopContextProvider;












// import React, { createContext, useState } from 'react'
// import all_product from '../Components/Assets/all_product.js'

// export const ShopContext = createContext(null)

// const getDefaultCart = () => {
//   let cart = {}
//   for (let index = 0; index < all_product.length; index++) {
//     cart[index] = 0
//   }
//   return cart
// }

// const ShopContextProvider = (props) => {

//   const [cartItems, setCartItems] = useState(getDefaultCart())

//   const addToCart = (itemId) => {
//     setCartItems((prev) => ({
//       ...prev,
//       [itemId]: prev[itemId] + 1
//     }))
//   }

//   const removeFromCart = (itemId) => {
//     setCartItems((prev) => ({
//       ...prev,
//       [itemId]: prev[itemId] - 1
//     }))
//   }

//   const contextValue = {
//     all_product,
//     cartItems,
//     addToCart,
//     removeFromCart
//   }

//   return (
//     <ShopContext.Provider value={contextValue}>
//       {props.children}
//     </ShopContext.Provider>
//   )
// }

// export default ShopContextProvider
