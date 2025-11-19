import React from 'react'
import logo from "./assets/logo.png";

function footer() {
  return (
    <div>
      <footer className="bg-green-700 text-white text-center py-4 mt-auto">
              <div className="flex flex-col md:flex-row items-center justify-center space-x-2 text-sm">
                <img src={logo} alt={logo} className="w-12 h-12 mb-2 md:mb-0" />
                <p>
                  Powered By <a href="#" className="underline font-semibold">Wakocode</a> |
                  <a href="#" className="underline mx-1">Terms & Conditions</a> |
                  © 2025 All Rights Reserved
                </p>
              </div>
            </footer>
    </div>
  )
}

export default footer
