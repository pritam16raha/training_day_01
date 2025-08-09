import Differentiators from "@/pages/home/__components/Differentiators";
import HomeMain from "@/pages/home/__components/HomeMain";
import RequestCallBack from "@/pages/home/__components/RequestCallBack";
import SuccessStories from "@/pages/home/__components/SuccessStories";
import WhyUs from "@/pages/home/__components/WhyUs";

export default function Home() {
  return (
    <>
      <HomeMain />
      <WhyUs />
      <Differentiators />
      <SuccessStories />
      <RequestCallBack />
    </>
  );
}
