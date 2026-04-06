import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home';
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer';
import Login from './components/Login';
import { useAppContext } from './context/Appcontext';
import AllProducts from './pages/AllProducts';
import Contact from './pages/Contact';
import ProductsCategories from './pages/ProductsCategories';
import ProductsDetails from './pages/ProductsDetails';
import Cart from './pages/Cart';
import AddAddress from './pages/AddAddress';
import MyOrder from './pages/MyOrder';
import Help from './pages/Help';
import Profile from './pages/Profile';
import SellerLogin from './components/Seller/SellerLogin';
import SellerLayout from './components/Seller/SellerLayout';
import AddProduct from './components/Seller/AddProduct';
import ProductList from './components/Seller/ProductList';
import Orders from './components/Seller/Orders';

const App = () => {

  const isSellerpath = useLocation().pathname.includes('seller');
  const { showuserlogin, isseller } = useAppContext();

  return (
    <>
      <div className='text-default min-h-screen text-gray-700 bg-white'>
        {!isSellerpath && <Navbar />}
        
        {showuserlogin && <Login />}
        
        <Toaster />

        <div className='px-6 md:px-16 lg:px-2'>
          <Routes>

            <Route path='/' element={<Home />} />
            <Route path='/products' element={<AllProducts />} />
            <Route path='/products/:category' element={<ProductsCategories />} />
            <Route path='/products/:category/:id' element={<ProductsDetails />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/add-address' element={<AddAddress />} />
            <Route path='/my-orders' element={<MyOrder />} />
            <Route path='/help' element={<Help />} />
            <Route path='/profile' element={<Profile />} />

            {/* Seller Routes */}
            <Route
              path="/seller"
              element={isseller ? <SellerLayout /> : <SellerLogin />}
            >
              <Route index element={<AddProduct />} />
              <Route path="product-list" element={<ProductList />} />
              <Route path="orders" element={<Orders />} />
            </Route>

          </Routes>
        </div>

        {!isSellerpath && <Footer />}
      </div>
    </>
  )
}

export default App