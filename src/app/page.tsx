import Image from "next/image";
import H from "./components/H";
import P from "./components/p";
import Img from "./components/img";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center p-5  bg-[var(--Very-dark-blue-main-background)] ">
     <div className="flex w-[1000px] h-[400px] rounded-[20px] bg-darkBlue overflow-hidden  bg-[var(--Dark-desaturated-blue-card-background)]  ">

      <div className="flex flex-col justify-between w-1/2 p-[50px]">
    <H 
    h2="Get" cn="text-[30px] ml-[50px]"
    span="insights" 
     hs="that help"
     h3=" your business grow." 
      />

   <P txt="Discover the benefits of data analytics and make 
    better decisions regarding revenue, customer 
    experience, and overall efficiency."   />

      <div className="flex justify-between pt-[20px] pr-[20px]  ">
<div className="flex flex-col ">
  <H h3="10k+"/>
  <P txt="Companies" cn="ml-[0px]"/>
</div>
<div className="flex flex-col ">
  <H h3="314" />
  <P txt="Templates" cn="ml-[0px]"/>
</div>
<div className="flex flex-col  ">
  <H  h3="12M+" />
  <P txt=" Queries " cn="ml-[0px]"/>
</div>

      </div>


      </div>


<div className="relative w-1/2 h-full">
  <Img cn="w-full h-full object-cover" src="/image-header-desktop.jpg" alt="" />
  <div className="absolute inset-0  opacity-50 mix-blend-multiply bg-[var(--Soft-violet-accent)]"></div>
</div>



     </div>





















    </div>
  );
}
