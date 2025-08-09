import React from "react";
import Header from "@/components/common/Header";
import Banner from "./Banner";
import Services from "./Services";

export default function HomeMain() {
  return (
    <div>
      <div
        className="bg-cover bg-fill"
        style={{
          backgroundImage: "url('/assets/banner-image.jpg')",
        }}
      >
        <div className="">
          <Header />
          <Banner />
        </div>
      </div>

      <div>
        <Services />
      </div>
    </div>
  );
}
