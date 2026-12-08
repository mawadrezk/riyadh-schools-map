
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// بنقول لـ React يرسم الـ App جوه الـ div اللي id بتاعه root (في public/index.html)
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
