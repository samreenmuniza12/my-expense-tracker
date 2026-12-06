import { useContext } from 'react';
import { SIDE_MENU_DATA } from '../../utils/data';
import { UserContext } from '../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import CharAvatar from '../Cards/CharAvatar';

const SideMenu = ({ activeMenu }) => {
 const { user, clearUser } = useContext(UserContext);
 
 const navigate = useNavigate();

 const handleClick = (route) => {
    if (route === "logout") {
        handleLogout();
        return;
    }
    navigate(route);
 };

 const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/login");
 };
  return <div className="w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-200/50 p-5 sticky top-[61px] z-30">
       <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-7">
         {user?.profileImageUrl ? (
            <img
               src={user?.profileImageUrl || ""}
               alt="Profile Image"
               className="w-20 h-20 rounded-full text-white bg-primary"
         />) : (
           <CharAvatar
             fullName={user?.fullName}
              width="w-20"
              height="h-20"
              style="text-xl"
              />
          )}
         <h5 className="text-gray-950 font-medium leading-6">
            {user?.fullName || ""}
         </h5>
       </div>

       {SIDE_MENU_DATA.map((item, index) => (
         <button
           key={`menu_${index}`}
           type="button"
           className={`mb-3 flex w-full cursor-pointer items-center gap-4 rounded-lg px-6 py-3 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ${
             activeMenu === item.label
               ? "bg-primary text-white hover:bg-violet-700"
               : "hover:bg-violet-50 hover:text-violet-800"
           }`}
           onClick={() => handleClick(item.path)}
          >
            <item.icon className="text-xl" />
            {item.label}
          </button> 
       ))}
      
    </div>;
}

export default SideMenu
