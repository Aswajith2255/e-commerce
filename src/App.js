import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Shop from './Pages/Shop.jsx'
import ShopCategory from './Pages/ShopCategory.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Product from './Pages/Product.jsx'
import Cart from './Pages/Cart.jsx'
import LoginSingup from './Pages/LoginSignup.jsx'
import Footer from './Components/Footer/Footer.jsx'
import men_banner from './Components/Assets/banner_mens.png'
import women_banner from './Components/Assets/banner_womens.png'
import kid_banner from './Components/Assets/banner_kids.png'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />

<Route path='/menu' element={<ShopCategory  />} />
          <Route path='/mens' element={<ShopCategory banner={men_banner} category='men' />} />
          <Route path='/womens' element={<ShopCategory banner={women_banner} category='women' />} />
          <Route path='/kids' element={<ShopCategory banner={kid_banner} category='kid' />} />
          <Route path='/product' element={<Product />} />
          <Route path='/product/:productId' element={<Product />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<LoginSingup />} />
        </Routes>
   <Footer/>
      </BrowserRouter>



    </div>
  )
}

export default App


// import React from 'react'
// import Navbar from './Components/Navbar/Navbar'
// import Shop from './Pages/Shop.jsx'
// import ShopCategory from './Pages/ShopCategory.jsx'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Product from './Pages/Product.jsx'
// import Cart from './Pages/Cart.jsx'
// import LoginSingup from './Pages/LoginSignup.jsx'
// import Footer from './Components/Footer/Footer.jsx'
// import men_banner from './Components/Assets/banner_mens.png'
// import women_banner from './Components/Assets/banner_womens.png'
// import kid_banner from './Components/Assets/banner_kids.png'

// const App = () => {
//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         <Route path='/' element={<Shop />} />
//         <Route path='/mens' element={<ShopCategory banner={men_banner} category='men' />} />
//         <Route path='/womens' element={<ShopCategory banner={women_banner} category='women' />} />
//         <Route path='/kids' element={<ShopCategory banner={kid_banner} category='kid' />} />
//         <Route path='/product/:productId' element={<Product />} />
//         <Route path='/cart' element={<Cart />} />
//         <Route path='/login' element={<LoginSingup />} />
//       </Routes>
//       <Footer/>
//     </BrowserRouter>
//   )
// }

// export default App    