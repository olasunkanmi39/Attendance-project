

import Navbar from "../components/Navbar.jsx";
import adminImage from "../assets/component_263.png";

import Footer from "../footer.jsx";

const Admin = () => {
  return (
  <div className="min-h-screen bg-white flex flex-col">
      {/* Top Navbar */}
      <header>
       <Navbar />
      </header>

      {/* Login Section */}
      <div className="flex-grow flex items-center justify-center px-4 py-10">
        <div className="bg-[#eaf8f5] shadow-lg rounded-2xl flex flex-col md:flex-row w-full max-w-4xl overflow-hidden">
          {/* Left side: form */}
          <div className="flex-1 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-orange-600 mb-6">
              Hello Admin
            </h2>

            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Example@Email.Com"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="At Least 8 Characters"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                  <span className="absolute right-3 top-2 text-gray-500 cursor-pointer">
                    👁️
                  </span>
                </div>
              </div>

              <div className="text-right text-sm">
                <a href="#" className="text-orange-600 font-medium">
                  Forgot Password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-2 rounded-md hover:bg-orange-700"
              >
                Sign In
              </button>

              <p className="text-center text-sm mt-2 text-gray-600">
                Don’t You Have An Account?{" "}
                <a href="#" className="text-orange-600 font-medium">
                  Sign Up
                </a>
              </p>
            </form>
          </div>

          {/* Right side: image */}
          <div className="hidden md:flex items-center justify-center bg-[#f5f0ec] flex-1">
            <img
              src={adminImage}
              alt="Admin Illustration"
              className="w-72 object-contain"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      
      <Footer/>
      
    </div>
  );
};

export default Admin;
