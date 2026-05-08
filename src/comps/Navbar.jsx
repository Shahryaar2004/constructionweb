
// import React, { useState, useEffect } from 'react';
// import { Phone, Mail, Menu, X, LogOut } from 'lucide-react'; // Imported LogOut icon
// import { Link, useNavigate } from 'react-router-dom'; 
// import logo from '../assets/topnfast.PNG'; 

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const navigate = useNavigate();

//   // 1. Check if the user is logged in when the Navbar loads
//   useEffect(() => {
//     const user = localStorage.getItem("userData");
//     if (user) {
//       setIsLoggedIn(true);
//     }
//   }, []); // The empty array means this runs once when the page loads

//   // 2. Handle the logout process
//   const handleLogout = () => {
//     localStorage.removeItem("userData");
//     localStorage.removeItem("userToken");
//     setIsLoggedIn(false);
//     navigate('/'); // Refresh the view
//   };

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50 px-4 md:px-8 h-20 flex items-center justify-between">
      
//       {/* LOGO SECTION */}
//       <div className="flex items-center gap-2 md:gap-4">
//         <img 
//           src={logo} 
//           alt="Top N Fast Logo" 
//           className="w-24 sm:w-36 md:w-44 h-auto object-contain drop-shadow-sm" 
//         />
//         <div className="hidden sm:block">
//           <h1 className="text-[#001D3D] font-black text-xl md:text-2xl leading-none tracking-tight">Top N Fast</h1>
//           <p className="text-[#FFB800] text-[8px] md:text-[10px] uppercase font-bold tracking-[0.2em] mt-1">Construction Excellence</p>
//         </div>
//       </div>

//       {/* DESKTOP LINKS */}
//       <ul className="hidden xl:flex items-center gap-8 font-semibold text-gray-800">
//         {['Home', 'About', 'Services', 'Team', 'Clients'].map((link) => (
//           <li key={link}>
//             <a 
//               href={`#${link.toLowerCase()}`} 
//               className="transition-colors duration-300 hover:text-[#FFB800] cursor-pointer"
//             >
//               {link}
//             </a>
//           </li>
//         ))}
//       </ul>

//       {/* RIGHT SIDE ITEMS */}
//       <div className="flex items-center gap-3 md:gap-6">
        
//         {/* Desktop Contact Info */}
//         <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-700">
//           <div className="flex items-center gap-2 hover:text-[#FFB800] transition-colors cursor-pointer">
//             <Phone size={18} className="text-[#FFB800]" />
//             <span>+932006809672</span>
//           </div>
//           <div className="h-6 w-[1px] bg-gray-300"></div>
//           <div className="flex items-center gap-2 hover:text-[#FFB800] transition-colors cursor-pointer">
//             <Mail size={18} className="text-[#FFB800]" />
//             <span>topnfast72@gmail.com</span>
//           </div>
//         </div>
        
//         {/* Desktop Buttons */}
//         <div className="hidden md:flex items-center gap-3">
          
//           {/* 3. CONDITIONAL RENDERING FOR DESKTOP LOGIN/LOGOUT */}
//           {isLoggedIn ? (
//             <button 
//               onClick={handleLogout}
//               className="flex items-center gap-2 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold py-2 px-5 rounded-lg transition-all duration-300 text-center"
//             >
//               <LogOut size={16} /> Logout
//             </button>
//           ) : (
//             <Link 
//               to="/login"
//               className="border-2 border-[#001D3D] text-[#001D3D] hover:bg-[#001D3D] hover:text-white font-bold py-2 px-5 rounded-lg transition-all duration-300 text-center"
//             >
//               Client Login
//             </Link>
//           )}

//           <a 
//             href="#quote"
//             className="bg-[#FFB800] hover:bg-black hover:text-white text-black font-bold py-2.5 px-6 rounded-lg transition-all duration-300 shadow-md text-center"
//           >
//             Get Quote
//           </a>
//         </div>

//         {/* Mobile Hamburger Toggle */}
//         <button 
//           className="xl:hidden p-2 text-[#001D3D] hover:text-[#FFB800] transition-colors"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           {isOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       {/* MOBILE DROPDOWN MENU */}
//       {isOpen && (
//         <div className="xl:hidden absolute top-20 left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col px-6 py-6 space-y-6">
          
//           <ul className="flex flex-col gap-4 font-semibold text-gray-800">
//             {['Home', 'About', 'Services', 'Team', 'Clients'].map((link) => (
//               <li key={link}>
//                 <a 
//                   href={`#${link.toLowerCase()}`} 
//                   className="block text-lg hover:text-[#FFB800] transition-colors"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {link}
//                 </a>
//               </li>
//             ))}
//           </ul>

//           <div className="flex flex-col gap-4 pt-4 border-t border-gray-100">
//             <div className="flex items-center gap-3 text-gray-700 font-medium">
//               <Phone size={20} className="text-[#FFB800]" />
//               <span>+932006809672</span>
//             </div>
//             <div className="flex items-center gap-3 text-gray-700 font-medium">
//               <Mail size={20} className="text-[#FFB800]" />
//               <span>topnfast72@gmail.com</span>
//             </div>
//           </div>

//           {/* Mobile Buttons */}
//           <div className="flex flex-col gap-3 mt-2">
//             <a 
//               href="#quote"
//               onClick={() => setIsOpen(false)}
//               className="bg-[#FFB800] hover:bg-black hover:text-white text-black font-bold py-3.5 w-full rounded-lg transition-all duration-300 shadow-md text-center inline-block"
//             >
//               Get Quote
//             </a>

//             {/* 4. CONDITIONAL RENDERING FOR MOBILE LOGIN/LOGOUT */}
//             {isLoggedIn ? (
//               <button 
//                 onClick={() => { handleLogout(); setIsOpen(false); }}
//                 className="flex items-center justify-center gap-2 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold py-3.5 w-full rounded-lg transition-all duration-300 text-center"
//               >
//                 <LogOut size={18} /> Logout
//               </button>
//             ) : (
//               <Link 
//                 to="/login"
//                 onClick={() => setIsOpen(false)}
//                 className="border-2 border-[#001D3D] text-[#001D3D] hover:bg-[#001D3D] hover:text-white font-bold py-3.5 w-full rounded-lg transition-all duration-300 text-center inline-block"
//               >
//                 Client Login
//               </Link>
//             )}
//           </div>

//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, LogOut, ChevronDown, Activity } from 'lucide-react'; 
import { Link, useNavigate } from 'react-router-dom'; 
import logo from '../assets/topnfast.PNG'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("userData");
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userData");
    localStorage.removeItem("userToken");
    setIsLoggedIn(false);
    navigate('/'); 
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50 px-4 md:px-8 h-20 flex items-center justify-between">
      
      {/* 1. LOGO SECTION */}
      <div className="flex items-center gap-2 md:gap-4">
        <img 
          src={logo} 
          alt="Top N Fast Logo" 
          className="w-24 sm:w-36 md:w-44 h-auto object-contain drop-shadow-sm" 
        />
        <div className="hidden sm:block">
          <h1 className="text-[#001D3D] font-black text-xl md:text-2xl leading-none tracking-tight">Top N Fast</h1>
          <p className="text-[#FFB800] text-[8px] md:text-[10px] uppercase font-bold tracking-[0.2em] mt-1">Construction Excellence</p>
        </div>
      </div>

      {/* 2. DESKTOP RIGHT SIDE */}
      <div className="hidden xl:flex items-center gap-6">
        
        {/* Sleek Desktop Dropdown Menu */}
        <div className="relative group py-6">
          <button className="flex items-center gap-1 font-bold text-[#001D3D] hover:text-[#FFB800] transition-colors">
            Menu <ChevronDown size={16} className="group-hover:rotate-180 transition-transform duration-300" />
          </button>
          
          <div className="absolute top-full right-0 mt-[-10px] w-48 bg-white shadow-xl border border-gray-100 rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-3">
            {['Home', 'About', 'Services', 'Team', 'Clients'].map((link) => (
              <a 
                key={link}
                href={`#${link.toLowerCase()}`} 
                className="px-5 py-2.5 font-semibold text-gray-700 hover:text-[#FFB800] hover:bg-gray-50 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="h-6 w-[1px] bg-gray-300"></div>

        {/* RESTORED: Desktop Contact Info */}
        <div className="hidden 2xl:flex items-center gap-6 text-sm font-medium text-gray-700">
          <div className="flex items-center gap-2 hover:text-[#FFB800] transition-colors cursor-pointer">
            <Phone size={18} className="text-[#FFB800]" />
            <span>+932006809672</span>
          </div>
          <div className="h-4 w-[1px] bg-gray-300"></div>
          <div className="flex items-center gap-2 hover:text-[#FFB800] transition-colors cursor-pointer">
            <Mail size={18} className="text-[#FFB800]" />
            <span>topnfast72@gmail.com</span>
          </div>
        </div>
        
        <div className="hidden 2xl:block h-6 w-[1px] bg-gray-300"></div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          
          {isLoggedIn ? (
            <>
              {/* Track Progress Link (Logged In Only) */}
              <Link 
                to="/track-progress"
                className="flex items-center gap-2 text-[#001D3D] font-bold hover:text-[#FFB800] transition-colors mr-2 border-2 border-[#001D3D] py-1.5 px-4 rounded-lg"
              >
                <Activity size={18} /> Track Progress
              </Link>
              
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold py-1.5 px-3 rounded-lg transition-all duration-300 text-center"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <Link 
              to="/login"
              className="border-2 border-[#001D3D] text-[#001D3D] hover:bg-[#001D3D] hover:text-white font-bold py-1.5 px-5 rounded-lg transition-all duration-300 text-center"
            >
              Client Login
            </Link>
          )}

          <a 
            href="#quote"
            className="bg-[#FFB800] hover:bg-black hover:text-white text-black font-bold py-2 px-6 rounded-lg transition-all duration-300 shadow-md text-center"
          >
            Get Quote
          </a>
        </div>
      </div>

      {/* 3. MOBILE HAMBURGER TOGGLE */}
      <div className="xl:hidden flex items-center gap-4">
        {isLoggedIn && (
          <Link to="/track-progress" className="text-[#001D3D] hover:text-[#FFB800]">
            <Activity size={24} />
          </Link>
        )}
        
        <button 
          className="p-2 text-[#001D3D] hover:text-[#FFB800] transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* 4. MOBILE DROPDOWN MENU */}
      {isOpen && (
        <div className="xl:hidden absolute top-20 left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col px-6 py-6 space-y-6">
          
          <ul className="flex flex-col gap-2 font-semibold text-gray-800">
            {['Home', 'About', 'Services', 'Team', 'Clients'].map((link) => (
              <li key={link}>
                <a 
                  href={`#${link.toLowerCase()}`} 
                  className="block text-lg py-2 hover:text-[#FFB800] transition-colors border-b border-gray-50"
                  onClick={() => setIsOpen(false)}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Contact Info */}
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex items-center gap-3 text-gray-700 font-medium">
              <Phone size={20} className="text-[#FFB800]" />
              <span>+932006809672</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700 font-medium">
              <Mail size={20} className="text-[#FFB800]" />
              <span>topnfast72@gmail.com</span>
            </div>
          </div>

          {/* Mobile Buttons */}
          <div className="flex flex-col gap-3 mt-2">
            
            {isLoggedIn && (
              <Link 
                to="/track-progress"
                onClick={() => setIsOpen(false)}
                className="flex justify-center items-center gap-2 bg-[#001D3D] text-white font-bold py-3.5 w-full rounded-lg transition-all duration-300 shadow-md text-center"
              >
                <Activity size={18} /> Track Progress
              </Link>
            )}

            <a 
              href="#quote"
              onClick={() => setIsOpen(false)}
              className="bg-[#FFB800] hover:bg-black hover:text-white text-black font-bold py-3.5 w-full rounded-lg transition-all duration-300 shadow-md text-center inline-block"
            >
              Get Quote
            </a>

            {isLoggedIn ? (
              <button 
                onClick={() => { handleLogout(); setIsOpen(false); }}
                className="flex items-center justify-center gap-2 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold py-3 w-full rounded-lg transition-all duration-300 text-center"
              >
                <LogOut size={18} /> Logout
              </button>
            ) : (
              <Link 
                to="/login"
                onClick={() => setIsOpen(false)}
                className="border-2 border-[#001D3D] text-[#001D3D] hover:bg-[#001D3D] hover:text-white font-bold py-3.5 w-full rounded-lg transition-all duration-300 text-center inline-block"
              >
                Client Login
              </Link>
            )}
          </div>

        </div>
      )}
    </nav>
  );
};

export default Navbar;