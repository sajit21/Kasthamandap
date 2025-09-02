import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Header from "./components/Header";



export const metadata = {
  title: "Kasthamandap",
  description: "Next.js project ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* what will be the background */}
      <body className="bg-white text-gray-900 "> 
      
        


        <div className="max-w-screen-3xl w-full mx-auto ">



        {/* Fixed wrapper for header + navbar */}
        <div className="fixed top-0 left-0 w-full z-50">
          <Header />
          <Navbar />
        </div>
       

        {children}
        </div>


      </body>
    </html>
  );
}
