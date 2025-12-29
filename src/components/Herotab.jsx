import vector7tab from "../assets/Vector7tab.png";
import maskgrouptab from "../assets/Maskgrouptab.png";

function Herotab() {
  return (
    <>
      <div className="">
        <div
          className="w-full h-screen bg-cover bg-center relative"
          style={{ backgroundImage: `url(${vector7tab})` }}
        >
          <div
            className="w-full h-full absolute z-5 top-0 bg-cover"
            style={{ backgroundImage: `url(${maskgrouptab})` }}
          ></div>
        </div>
      </div>
    </>
  );
}

export default Herotab;
