import React from "react";
import user from "../../assets/user.png";

function Sidebar({ sidebar, setCategoryId, categoryId}) {
  const menues = [
    { id: 1, name: "Home", icon: "fa-solid fa-house", categoryId: 0 },
    { id: 2, name: "Gaming", icon: "fas fa-gamepad", categoryId: 20 },
    { id: 3, name: "Automobiles", icon: "fa-solid fa-car", categoryId: 2 },
    { id: 4, name: "Sports", icon: "fa-solid fa-baseball", categoryId: 17 },
    { id: 5, name: "Entertainment", icon: "fas fa-tv", categoryId: 24 },
    { id: 6, name: "Technology", icon: "fa-solid fa-brain", categoryId: 28 },
    { id: 7, name: "Music", icon: "fa-solid fa-music", categoryId: 10 },
    { id: 8, name: "Blogs", icon: "fa-solid fa-blog", categoryId: 22 },
    { id: 9, name: "News", icon: "fa-solid fa-newspaper", categoryId: 25 },
  ];

  const users = [
    { id: 1, name: "PewDiePie", img: user },
    { id: 2, name: "PewDiePie", img: user },
    { id: 3, name: "PewDiePie", img: user },
    { id: 4, name: "PewDiePie", img: user },
  ];

  return (
    <>
      <aside className={`bg-white h-screen fixed top-0 left-0 pl-[2%] pt-[80px] z-10 ${sidebar ? 'w-[15%]' : 'w-[5%]'}`}>
        <div className="">
          <ul className="flex flex-col gap-y-[20px]">
            {menues.map((menu) => (
              <li key={menu.id} onClick={() => setCategoryId(menu.categoryId)} className="flex items-center gap-x-[20px] cursor-pointer">
                <i className={`${menu.icon} ${categoryId == menu.categoryId ? "border-b-4 border-red-500" : ""}`}></i>
                <p className={`${sidebar ? "" : "hidden"} ${categoryId == menu.categoryId ? "text-red-500" : ""} `} >{menu.name}</p>
              </li>
            ))}
          </ul>
        </div>
        <hr className="my-[20px]"/>
        <h3 className={`${sidebar ? "" : "hidden"} mb-[15px]`}>SUBSCRIBED</h3>
        <ul className="flex flex-col gap-y-[20px]">
          {users.map((user) => (
            <li key={user.id} className="flex items-center gap-x-[20px]">
              <img src={user.img} alt="" className="w-[35px] rounded-full"/>
              <p  className={`${sidebar ? "" : "hidden"}`}>{user.name}</p>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;
