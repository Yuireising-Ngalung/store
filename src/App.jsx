import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import Header from "./header_footer/Header";
import Counter from "./pages/Counter";
import Footer from "./header_footer/Footer";



const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const CreateProductForm = lazy(() => import('./pages/adminDashboard/CreateProductForm'));
const UpdateProductForm = lazy(() => import('./pages/adminDashboard/UpdateProductForm'));
const Service = lazy(() => import('./pages/Service'));
const Frame = lazy(() => import('./pages/Frame'));




export default function App(){
  return(<BrowserRouter>
    <Header />
    <Suspense fallback={<div> <h2>Loading...</h2></div>}>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="contact" element={<Contact />} />
        <Route path="service" element={<Service />} />
        <Route path="login" element={<Login />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="createproduct" element={<CreateProductForm />} />
        <Route path="updateproduct" element={<UpdateProductForm />} />
        <Route path="counter" element={<Counter />} />
        <Route path="frame" element={<Frame />} />
      </Routes>
    </Suspense>
    <Footer />
  </BrowserRouter>)
}