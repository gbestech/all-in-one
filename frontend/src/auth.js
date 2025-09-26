
// import { useState, useEffect } from "react";
// import { jwtDecode } from "jwt-decode";
// import api from "./api";
// import { ACCESS_TOKEN, REFRESH_TOKEN, GOOGLE_ACCESS_TOKEN } from "./token";
// import { FcCheckmark } from "react-icons/fc";

// export const useAuthentication = () => {
//     const [isAuthorized, setIsAuthorized] = useState(false);
//     const [user, setUser] = useState(null);

//     useEffect(() => {
//         const auth = async () => {
//             const token = localStorage.getItem(ACCESS_TOKEN);
//             const googleAccessToken = localStorage.getItem(GOOGLE_ACCESS_TOKEN);
//             console.log(ACCESS_TOKEN, token);
//             console.log(GOOGLE_ACCESS_TOKEN, googleAccessToken);

//             if (token) {
//                 const decoded = jwtDecode(token);
//                 const tokenExp = decoded.exp;
//                 const now = Date.now() / 1000;

//                 if (tokenExp < now) {
//                     await refreshToken();
//                 } else {
//                     setIsAuthorized(true);
//                     // Get user info from localStorage instead of token
//                     setUser({
//                         username: localStorage.getItem('fullname') ||
//                             localStorage.getItem('username') ||
//                             decoded.username ||
//                             'User',
//                         email: localStorage.getItem('email') || decoded.email,
//                         role: localStorage.getItem('role'),
//                         department: localStorage.getItem('department')
//                     });
//                 }
//             } else if (googleAccessToken) {
//                 const isGoogleTokenValid = await validateGoogleToken(googleAccessToken);
//                 console.log("Google token is valid", isGoogleTokenValid);
//                 if (isGoogleTokenValid) {
//                     setIsAuthorized(true);
//                     // For Google users, you might need to get user info differently
//                     setUser({
//                         username: localStorage.getItem('fullname') ||
//                             localStorage.getItem('username') ||
//                             'Google User',
//                         email: localStorage.getItem('email'),
//                         role: localStorage.getItem('role'),
//                         department: localStorage.getItem('department')
//                     });
//                 } else {
//                     setIsAuthorized(false);
//                     setUser(null);
//                 }
//             } else {
//                 setIsAuthorized(false);
//                 setUser(null);
//             }
//         };

//         auth().catch(() => {
//             setIsAuthorized(false);
//             setUser(null);
//         });
//     }, []);

//     const refreshToken = async () => {
//         const refresh = localStorage.getItem(REFRESH_TOKEN);
//         try {
//             const res = await api.post("/api/token/refresh/", {
//                 refresh: refresh,
//             });
//             if (res.status === 200) {
//                 localStorage.setItem(ACCESS_TOKEN, res.data.access);
//                 setIsAuthorized(true);

//                 // Set user info from localStorage after token refresh
//                 setUser({
//                     username: localStorage.getItem('fullname') ||
//                         localStorage.getItem('username') ||
//                         'User',
//                     email: localStorage.getItem('email'),
//                     role: localStorage.getItem('role'),
//                     department: localStorage.getItem('department')
//                 });
//             } else {
//                 setIsAuthorized(false);
//                 setUser(null);
//             }
//         } catch (error) {
//             console.error("Error refreshing token:", error);
//             setIsAuthorized(false);
//             setUser(null);
//         }
//     };

//     const validateGoogleToken = async (googleAccessToken) => {
//         try {
//             const res = await api.post(
//                 "/api/google/validate_token/",
//                 { access_token: googleAccessToken },
//                 {
//                     headers: {
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );
//             console.log("Validation response:", res.data);
//             return res.data.valid;
//         } catch (error) {
//             console.log("Error validating Google token", error);
//             return false;
//         }
//     };

//     const logout = () => {
//         localStorage.removeItem(ACCESS_TOKEN);
//         localStorage.removeItem(REFRESH_TOKEN);
//         localStorage.removeItem(GOOGLE_ACCESS_TOKEN);
//         // Clear user data from localStorage
//         localStorage.removeItem('fullname');
//         localStorage.removeItem('username');
//         localStorage.removeItem('email');
//         localStorage.removeItem('role');
//         localStorage.removeItem('department');

//         setIsAuthorized(false);
//         setUser(null);
//         window.location.href = "/login";

//     };

//     return { isAuthorized, user, logout };
// };
import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import api from "./api";
import { ACCESS_TOKEN, REFRESH_TOKEN, GOOGLE_ACCESS_TOKEN } from "./token";

export const useAuthentication = () => {
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const auth = async () => {
            const token = localStorage.getItem(ACCESS_TOKEN);
            const googleAccessToken = localStorage.getItem(GOOGLE_ACCESS_TOKEN);

            console.log(ACCESS_TOKEN, token);
            console.log(GOOGLE_ACCESS_TOKEN, googleAccessToken);

            if (token) {
                const decoded = jwtDecode(token);
                const tokenExp = decoded.exp;
                const now = Date.now() / 1000;

                if (tokenExp < now) {
                    await refreshToken();
                } else {
                    setIsAuthorized(true);
                    setUser(decoded);
                    console.log("Decoded token user info:", decoded);
                }
            } else if (googleAccessToken) {
                const isGoogleTokenValid = await validateGoogleToken(googleAccessToken);
                console.log("Google token is valid", isGoogleTokenValid);
                if (isGoogleTokenValid) {
                    setIsAuthorized(true);
                } else {
                    setIsAuthorized(false);
                    setUser(null);
                }
            } else {
                setIsAuthorized(false);
                setUser(null);
            }
        };

        auth().catch(() => {
            setIsAuthorized(false);
            setUser(null);
        });
    }, []);

    const refreshToken = async () => {
        const refreshToken = localStorage.getItem(REFRESH_TOKEN);
        try {
            const res = await api.post("/api/token/refresh/", {
                refresh: refreshToken,
            });
            if (res.status === 200) {
                localStorage.setItem(ACCESS_TOKEN, res.data.access);
                setIsAuthorized(true);
            } else {
                setIsAuthorized(false);
                setUser(null);
            }
        } catch (error) {
            console.error("Error refreshing token:", error);
            setIsAuthorized(false);
            setUser(null);
        }
    };
    const validateGoogleToken = async (googleAccessToken) => {
        try {
            const res = await api.post(
                "/api/googlevalidate_token/",
                { access_token: googleAccessToken },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
            console.log("Validation response:", res.data);
            return res.data.valid;
        } catch (error) {
            console.log("Error validating Google token", error);
            return false;
        }
    }
    const logout = () => {
        localStorage.removeItem(ACCESS_TOKEN);
        // localStorage.removeItem(REFRESH_TOKEN);
        localStorage.removeItem(GOOGLE_ACCESS_TOKEN);
        setIsAuthorized(false);
        setUser(null);
        window.location.href = "/login";
    }
    return { isAuthorized, user, logout };
};

