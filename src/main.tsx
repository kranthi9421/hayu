import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import AuthUser from "./AuthUser.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      {/* <AuthUser> */}
        <App />
      {/* </AuthUser> */}
    </QueryClientProvider>
  </BrowserRouter>,
);
