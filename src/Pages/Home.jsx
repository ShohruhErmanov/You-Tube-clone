import { useState } from "react";
import Sidebar from "../Components/Sidebar/Sidebar";
import Feed from "../Components/Feed/Feed";

function Home({ sidebar }) {
  const [categoryId, setCategoryId] = useState(0);

  return (
    <>
    
        <Sidebar
          sidebar={sidebar}
          setCategoryId={setCategoryId}
          categoryId={categoryId}
        />
        <div className={`bg-[#f9f9f9]  pr-[2%] py-[20px] ${sidebar ? 'pl-[17%]' : 'pl-[5%]'}`}>
          <Feed categoryId={categoryId}/>
        </div>
    </>
  );
}

export default Home;
