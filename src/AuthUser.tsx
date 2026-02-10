// import { createContext, useContext, useState } from "react";

// import { createContext, useContext, useState } from "react";

// type User = {
//   name: string;
//   email: string;
// };

// type AuthUserType = {
//   user: User | null;
//   login: (data: User) => void;
//   logout: () => void;
// };

// const AuthUserContext = createContext<AuthUserType>({} as AuthUserType);

// export const AuthUser = ({ children }: { children: React.ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);

//   const login = (data: User) => {
//     setUser(data);
//   };

//   const logout = () => setUser(null);

//   return (
//     <AuthUserContext value={{ user, login, logout }}>
//       {children}
//     </AuthUserContext>
//   );
// };

// export const useAuth = () => useContext(AuthUserContext)

// import { createContext, useContext, useState } from "react";

// type Theme = "light" | "dark";

// type ThemContext = {
//   theme: Theme;
//   toggleTheme: () => void;
// };

// const AuthUserContext = createContext<ThemContext>({} as ThemContext);

// export const AuthUser = ({ children }: { children: React.ReactNode }) => {

//     const [theme, setTheme] = useState<Theme>("light");

//   const toggleTheme = () => {
//     setTheme((t) => (t === "light" ? "dark" : "light"));
//   };

//   return (
//     <AuthUserContext value={{ toggleTheme, theme }}>{children}</AuthUserContext>
//   );
// };

// export const useAuth = () => useContext(AuthUserContext);

// type User = {
//   name : string
//   email : string
// }

// type AuthUserCon = {
//   user : User | null
//   login : (data:User)=> void
//   logout : ()=> void
// }

// const AuthContext = createContext<AuthUserCon>({} as AuthUserCon)

// const AuthUser  = ({children}:{
//   children : React.ReactNode
// })=>{

//   const [user,setUser] = useState<User | null>(null)

//   const login = (data: any)=>{
//     setUser(data)
//   }

//   const logout = ()=>{
//     setUser(null)
//   }

//   return (
//     <AuthContext value={{user, login, logout}}>
//       {children}
//     </AuthContext>
//   )

// }

// export const useAuth = ()=> useContext(AuthContext)

// export default AuthUser

// type AuthContextType = {
//   user: string;
//   setUser: React.Dispatch<React.SetStateAction<string>>;
// };

// const AuthContext = createContext<AuthContextType>({
//   user: "",
//   setUser: () => {}
// });

// const AuthUser = ({ children }: { children: React.ReactNode }) => {

//   const [user, setUser] = useState("hayu");

//   return <AuthContext value={{ user, setUser }}>{children}</AuthContext>;
// };

// export const useAuth = () => useContext(AuthContext);

// export default AuthUser;

// type Theme = "light" | "dark";

// type ThemeContext = {
//   theme: Theme;
//   onThemeToggle: () => void;
// };

// const AuthCon = createContext<ThemeContext>({} as ThemeContext);

// const AuthUser = ({ children }: { children: React.ReactNode }) => {
//   const [theme, setTheme] = useState<Theme>("light");

//   const onThemeToggle = () => {
//     setTheme((prev) => (prev === "light" ? "dark" : "light"));
//   };

//   return (
//     <>
//       <AuthCon value={{ theme, onThemeToggle }}>{children}</AuthCon>
//     </>
//   );
// };

// export const useAuth = () => useContext(AuthCon);

// export default AuthUser;



// type User = {
//   name : string
//   email : string
// }


// type AuthType = {
//   user : User | null
//   login : (data:User)=> void
//   logout : ()=> void
// }

// const AuthUserContext = createContext<AuthType>({} as AuthType)


// const AuthUser = ({ children }: { children: React.ReactNode }) => {

//   const [user, setUser] = useState<User | null>(null)

// const login = (data:User)=>{
//   setUser(data)
// }
// const logout = ()=>{
//   setUser(null)
// }

//   return  (
//     <AuthUserContext value={{user, login, logout}}>
//       {children}
//     </AuthUserContext>
//   )
// };


// export const useAuth = () => useContext(AuthUserContext)

// export default AuthUser;
