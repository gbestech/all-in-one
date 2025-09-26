// import React, { useEffect, useState } from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import NotFound from "./Pages/NotFound";
// import About from "./Pages/About";
// import Home from "./Pages/Home";
// import AuthPage from "./Pages/AuthPage";
// import { useAuthentication } from "./auth";
// import MainLayout from "./layout/MainLayout";
// import SalesPage from "./Pages/Sales";
// import AddProduct from "./Pages/AddProduct";
// import axios from "axios";
// import HomePage from "./Pages/HomePage";
// import EditProduct from "./Pages/EditProduct";
// import ProductDetail from "./Pages/ProductDetail";
 

// // Dummy pages for now
// const Contact = () => (
//   <h2 className="text-center mt-10 text-2xl">Contact Us</h2>
// );

// const Logout = () => (
//   <h2 className="text-center mt-10 text-2xl">You have been logged out</h2>
// );

// const ProtectedLogin = ({ isAuthorized }) => {
//   return isAuthorized ? (
//     <Navigate to="/dashboard" />
//   ) : (
//     <AuthPage initialMethod="login" />
//   );
// };

// const ProtectedRegister = ({ isAuthorized }) => {
//   return isAuthorized ? (
//     <Navigate to="/dashboard" />
//   ) : (
//     <AuthPage initialMethod="register" />
//   );
// };

// const App = () => {
// const [products, setProducts] = useState([]);
//     useEffect(() => {
//       axios
//         .get("http://127.0.0.1:8000/products/")
//         .then((res) => {
//           console.log(res.data);
//           setProducts(res.data);
//         })
//         .catch((err) => {
//           console.log(err.message);
//         });
//     }, []);
//   const { isAuthorized } = useAuthentication();

//   return (
//     <Router>
//       <Routes>
//         {/* 🔑 Public routes (NO sidebar) */}
//         <Route
//           path="login"
//           element={<ProtectedLogin isAuthorized={isAuthorized} />}
//         />
//         <Route
//           path="register"
//           element={<ProtectedRegister isAuthorized={isAuthorized} />}
//         />

//         {/* 🔑 Protected routes (inside MainLayout → shows sidebar) */}
//         <Route path="/" element={<MainLayout />}>
//           <Route index element={<HomePage products={products} />} />
//           <Route path="/product" element={<AddProduct />} />
//           <Route path="about" element={<About />} />
//           <Route path="contact" element={<Contact />} />
//           <Route path="/sales" element={<SalesPage />} />
//           <Route path="logout" element={<Logout />} />
//           <Route path="/edit-product/:slug" element={<EditProduct />} />
//           <Route path="/products/:slug" element={<ProductDetail />} />
//           <Route path="*" element={<NotFound />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// };

// export default App;


import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import NotFound from "./Pages/NotFound";
import About from "./Pages/About";
import Home from "./Pages/Home";
import AuthPage from "./Pages/AuthPage";
import { useAuthentication } from "./auth";
import MainLayout from "./layout/MainLayout";
import SalesPage from "./Pages/Sales";
import AddProduct from "./Pages/AddProduct";
import axios from "axios";
import HomePage from "./Pages/HomePage";
import EditProduct from "./Pages/EditProduct";
import ProductDetail from "./Pages/ProductDetail";
import TopUpItem from "./Pages/TopUpItem";
import DashboardPage from "./Pages/Dashboard";

// Dummy pages
const Contact = () => (
  <h2 className="text-center mt-10 text-2xl">Contact Us</h2>
);

const Logout = () => (
  <h2 className="text-center mt-10 text-2xl">You have been logged out</h2>
);

const ProtectedLogin = ({ isAuthorized }) => {
  return isAuthorized ? (
    <Navigate to="/dashboard" />
  ) : (
    <AuthPage initialMethod="login" />
  );
};

const ProtectedRegister = ({ isAuthorized }) => {
  return isAuthorized ? (
    <Navigate to="/dashboard" />
  ) : (
    <AuthPage initialMethod="register" />
  );
};

const App = () => {
  const [products, setProducts] = useState([]);
  const { isAuthorized } = useAuthentication();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/products/")
      .then((res) => {
        console.log(res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err.message);
      });
  }, []);

  return (
    <Router>
      <Routes>
        {/* Redirect root `/` to login if not authorized */}
        <Route
          path="/"
          element={
            isAuthorized ? (
              <Navigate to="/dashboard" />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* 🔑 Public routes */}
        <Route
          path="login"
          element={<ProtectedLogin isAuthorized={isAuthorized} />}
        />
        <Route
          path="register"
          element={<ProtectedRegister isAuthorized={isAuthorized} />}
        />

        {/* 🔑 Protected routes (inside MainLayout → shows sidebar) */}
        <Route path="/" element={<MainLayout />}>
          {/* {/* <Route path="/" element={<HomePage products={products} />} /> */}
          <Route path="/showProducts" element={<HomePage products={products} />} /> 
          <Route path="/dashboard" element={<DashboardPage />} /> 
          <Route path="/product" element={<AddProduct />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="edit-product/:slug" element={<EditProduct />} />
          <Route path="products/:slug" element={<ProductDetail />} />
          <Route path="/addToExisting/:slug" element={<TopUpItem />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
