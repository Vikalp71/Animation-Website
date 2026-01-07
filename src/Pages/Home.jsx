import React from "react";
import Video from "../Component/Home/Video";
import HomeHeroText from "../Component/Home/HomeHeroText";
import HomeButtonText from "../Component/Home/HomeButtomText";

const Home = () => {
  return (
    <div>
    <div className="h-screen w-screen fixed">
      <Video />
    </div>

    <div className="h-screen w-screen relative flex flex-col">

     <HomeHeroText />
     <HomeButtonText />
    </div>

    </div>


  
  );
};

export default Home;
