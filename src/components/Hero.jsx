import vector7 from "../assets/Vector7.png";
import maskgroup from "../assets/maskgroup.png";
import chatgpt from "../assets/chatgpt.png";
import logo from "../assets/logo.png";
import vector7tab from "../assets/Vector7tab.png";
import maskgrouptab from "../assets/Maskgrouptab.png";
function Hero() {
  return (
    <>
      <div className="">
        <div className="w-full h-screen bg-cover bg-center relative" style={{ backgroundImage: `url(${vector7})` }}>
            <div className="w-full h-full absolute z-5 top-0 bg-cover" style={{ backgroundImage: `url(${maskgroup})` }}>
                
            </div>
          </div>

       

        
      </div>
    </>
  );
}

export default Hero;
