// // import { Link, useNavigate } from "react-router-dom";
// // import { useAthentication } from "../auth";

// // const Navbar = () => {
// //   const { isAuthorized, logout } = useAthentication();
// //   const navigate = useNavigate();

// //   const handleLogout = () => {
// //     logout();
// //   };

// //   return (
// //     <div>
// //       <nav className="bg-black border-gray-200 px-2 sm:px-4 py-2.5 rounded sticky top-0 z-50">
// //         <div className="container flex flex-wrap justify-between items-center mx-auto w-full">
// //           {/* Logo */}
// //           <Link to="/" className="flex items-center">
// //             <span className="self-center text-xl font-semibold whitespace-nowrap text-white">
// //               Market
// //             </span>
// //           </Link>

// //           {/* Menu Links */}
// //           <div className="w-full md:block md:w-auto" id="mobile-menu">
// //             <ul className="flex flex-col mt-4 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium">
// //               <li>
// //                 <Link
// //                   to="/"
// //                   className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //                   md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                 >
// //                   Home
// //                 </Link>
// //               </li>
// //               <li>
// //                 <Link
// //                   to="/about"
// //                   className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //                   md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                 >
// //                   About
// //                 </Link>
// //               </li>
// //               <li>
// //                 <Link
// //                   to="/contact"
// //                   className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //                   md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                 >
// //                   Contact Us
// //                 </Link>
// //               </li>

// //               {/* Auth Links */}
// //               {isAuthorized ? (
// //                 // ✅ Show only Logout when logged in
// //                 <li>
// //                   <Link
// //                     to="/logout"
// //                     onClick={handleLogout}
// //                     className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //       md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                   >
// //                     Logout
// //                   </Link>
// //                 </li>
// //               ) : (
// //                 // ✅ Show only Register + Login when not logged in
// //                 <>
// //                   <li>
// //                     <Link
// //                       to="/register"
// //                       className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //         md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                     >
// //                       Register
// //                     </Link>
// //                   </li>
// //                   <li>
// //                     <Link
// //                       to="/login"
// //                       className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //         md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                     >
// //                       Login
// //                     </Link>
// //                   </li>
// //                 </>
// //               )}
// //             </ul>
// //           </div>
// //         </div>
// //       </nav>
// //     </div>
// //   );
// // };

// // export default Navbar;

// // // import React from "react";
// // // import { Link } from "react-router-dom";
// // // import { useAthentication } from "../auth";

// // // const Navbar = () => {
// // //   const { isAuthorized, logout } = useAthentication();
// // //   const handleLogout = () => {
// // //     logout();
// // //   };
// // //   return (
// // //     <div>
// // //       <Link to="/">Home</Link>
// // //       <ul>
// // //         <li>
// // //           <Link to="/why">Why us</Link>
// // //         </li>
// // //         <li>
// // //           <Link to="/about">About us</Link>
// // //         </li>
// // //         <li>
// // //           <Link to="/contact">Contact us</Link>
// // //         </li>
// // //       </ul>
// // //       <ul>

// // //           <li>
// // //             <Link to="/logout">Logout</Link>
// // //           </li>

// // //             <li>
// // //               <Link to="/login">Log In</Link>
// // //             </li>
// // //             <li>
// // //               <Link to="/register">Register</Link>
// // //             </li>

// // //       </ul>
// // //     </div>
// // //   );
// // // };

// // // export default Navbar;

// // import { Link, useNavigate } from "react-router-dom";
// // import { useAthentication } from "../auth";

// // const Navbar = () => {
// //   const { isAuthorized, user, logout } = useAthentication(); // 👈 include user
// //   const navigate = useNavigate();

// //   const handleLogout = () => {
// //     logout();
// //     navigate("/login"); // 👈 after logout redirect to login
// //   };

// //   return (
// //     <div>
// //       <nav className="bg-black border-gray-200 px-2 sm:px-4 py-2.5 rounded sticky top-0 z-50">
// //         <div className="container flex flex-wrap justify-between items-center mx-auto w-full">
// //           {/* Logo */}
// //           <Link to="/" className="flex items-center">
// //             <span className="self-center text-xl font-semibold whitespace-nowrap text-white">
// //               Market
// //             </span>
// //           </Link>

// //           {/* Menu Links */}
// //           <div className="w-full md:block md:w-auto" id="mobile-menu">
// //             <ul className="flex flex-col mt-4 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium">
// //               <li>
// //                 <Link
// //                   to="/"
// //                   className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //                   md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                 >
// //                   Home
// //                 </Link>
// //               </li>
// //               <li>
// //                 <Link
// //                   to="/about"
// //                   className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //                   md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                 >
// //                   About
// //                 </Link>
// //               </li>
// //               <li>
// //                 <Link
// //                   to="/contact"
// //                   className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //                   md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                 >
// //                   Contact Us
// //                 </Link>
// //               </li>

// //               {/* Auth Links */}
// //               {isAuthorized ? (
// //                 <>
// //                   {/* 👇 Show username */}
// //                   <li className="text-white font-semibold">
// //                     Hi, {user?.name || user?.username || "User"}
// //                   </li>
// //                   <li>
// //                     <button
// //                       onClick={handleLogout}
// //                       className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //                         md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                     >
// //                       Logout
// //                     </button>
// //                   </li>
// //                 </>
// //               ) : (
// //                 <>
// //                   <li>
// //                     <Link
// //                       to="/register"
// //                       className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //                         md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                     >
// //                       Register
// //                     </Link>
// //                   </li>
// //                   <li>
// //                     <Link
// //                       to="/login"
// //                       className="block py-2 pr-4 pl-3 text-white rounded hover:bg-gray-800
// //                         md:hover:bg-transparent md:border-0 md:hover:text-red-400 md:p-0"
// //                     >
// //                       Login
// //                     </Link>
// //                   </li>
// //                 </>
// //               )}
// //             </ul>
// //           </div>
// //         </div>
// //       </nav>
// //     </div>
// //   );
// // };

// // export default Navbar;

// // import { Link, useNavigate } from "react-router-dom";
// // import { useAthentication } from "../auth";

// // const Navbar = () => {
// //   const { isAuthorized, user, logout } = useAthentication();
// //   const navigate = useNavigate();

// //   const handleLogout = () => {
// //     logout();
// //     navigate("/login"); // ✅ redirect to login page after logout
// //     console.log("User from context:", user);
// //   };

// //   return (
// //     <nav className="bg-black px-4 py-2.5 sticky top-0 z-50">
// //       <div className="flex justify-between items-center w-full">
// //         {/* Logo */}
// //         <Link to="/" className="text-white font-bold text-xl">
// //           Market
// //         </Link>

// //         {/* Links */}
// //         <ul className="flex space-x-6 text-white">
// //           <li>
// //             <Link to="/">Home</Link>
// //           </li>
// //           <li>
// //             <Link to="/about">About</Link>
// //           </li>
// //           <li>
// //             <Link to="/contact">Contact</Link>
// //           </li>

// //           {isAuthorized ? (
// //             <>
// //               <li className="text-green-400">Hi, {user?.username || "User"}</li>
// //               <li>
// //                 <button onClick={handleLogout} className="text-red-400">
// //                   Logout
// //                 </button>
// //               </li>
// //             </>
// //           ) : (
// //             <>
// //               <li>
// //                 <Link to="/register">Register</Link>
// //               </li>
// //               <li>
// //                 <Link to="/login">Login</Link>
// //               </li>
// //             </>
// //           )}
// //         </ul>
// //       </div>
// //     </nav>
// //   );
// // };

// // export default Navbar;

// import { Link, useNavigate } from "react-router-dom";
// import { useAuthentication } from "../auth"; // Fixed typo: useAthentication → useAuthentication

// const Navbar = () => {
//   const { isAuthorized, user, logout } = useAuthentication(); // Also fix here
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//     console.log("User from context:", user);
//   };

//   return (
//     <nav className="bg-black px-4 py-2.5 sticky top-0 z-50">
//       <div className="flex justify-between items-center w-full">
//         {/* Logo */}
//         <Link to="/" className="text-white font-bold text-xl">
//           Market
//         </Link>

//         {/* Links */}
//         <ul className="flex space-x-6 text-white">
//           <li>
//             <Link to="/">Home</Link>
//           </li>
//           <li>
//             <Link to="/about">About</Link>
//           </li>
//           <li>
//             <Link to="/contact">Contact</Link>
//           </li>

//           {isAuthorized ? (
//             <>
//               <li className="text-green-400">Hi, {user?.username || "User"}</li>
//               <li>
//                 <button onClick={handleLogout} className="text-red-400">
//                   Logout
//                 </button>
//               </li>
//             </>
//           ) : (
//             <>
//               <li>
//                 <Link to="/register">Register</Link>
//               </li>
//               <li>
//                 <Link to="/login">Login</Link>
//               </li>
//             </>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { Link, useNavigate } from "react-router-dom";
import { useAuthentication } from "../auth";

const Navbar = () => {
  const { isAuthorized, user, logout } = useAuthentication();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login"); // ✅ This now works
  };

  return (
    <nav className="bg-black px-4 py-2.5 sticky top-0 z-50">
      <div className="flex justify-between items-center w-full">
        <Link to="/" className="text-white font-bold text-xl">
          Market
        </Link>

        <ul className="flex space-x-6 text-white">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>

          {isAuthorized ? (
            <>
              {/* <li className="text-green-400">Hi, {user?.user_id || "User"}</li> */}
              <li>
                <button onClick={handleLogout} className="text-red-400">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/register">Register</Link>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
