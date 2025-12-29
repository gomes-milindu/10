import vector9mob from "../assetsvector9mob.png"
import maskgroupmob from "../Maskgroupmob.png"
function Heromob(){
    return(
        <>
             <div className="">
                    <div
                      className="w-full h-screen bg-cover bg-center relative"
                      style={{ backgroundImage: `url(${vector9mob})` }}
                    >
                      <div
                        className="w-full h-full absolute z-5 top-0 bg-cover"
                        style={{ backgroundImage: `url(${maskgroupmob})` }}
                      ></div>
                    </div>
                  </div>
        </>
    )
}

export default Heromob