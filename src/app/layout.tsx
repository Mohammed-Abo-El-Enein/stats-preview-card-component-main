// import React from "react";
import "./globals.css";


interface props {
  children: React.ReactNode;
}

export default function RootLayout ({ children }: props) {
  
   
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
