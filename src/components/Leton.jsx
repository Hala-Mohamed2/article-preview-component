import { useState } from "react"


export default function Leton() {

    const [share , setShare] = useState(false);



return (
    <div className="relative flex flex-col  md:flex-row items-center m-4 justify-center mx-auto md:h-[100vh] md:w-[1000px]">

        <div className="w-[250px] h-[250px]"> 
            <img className="h-full w-full object-cover rounded-tl-lg rounded-tr-lg md:rounded-tr-xs md:rounded-bl-lg" src="./images/drawers.jpg" alt="" />
        </div>

        <div className="bg-white w-[250px] md:w-[396px] h-[300px] md:h-[250px] rounded-tr-lg rounded-br-lg">
            <h3 className="text-gray-700 font-bold text-[17px] px-6 pt-6">Shift the overall look and feel by adding these wonderful 
            touches to furniture in your home</h3>
            <p className="text-gray-500 text-[12px] py-4 px-6">Ever been in a room and felt like something was missing? Perhaps 
            it felt slightly bare and uninviting. I’ve got some simple tips 
            to help you make any room feel complete.</p>

            <div className="flex items-center justify-between ">
                <div className="flex items-center gap-4 px-6">
                    <img className="w-9 h-9 rounded-full" src="./images/avatar-michelle.jpg" alt="" />
                    <div>
                        <h6 className="text-[12px] text-gray-700 font-bold">Michelle Appleton</h6>
                        <span className="text-[12px] text-gray-500">28 Jun 2020</span>
                    </div>
                </div>
                <div className="px-1 md:px-6">
                    <img onClick={()=> setShare(!share)} className="bg-gray-100 p-2 rounded-full cursor-pointer" src="./images/icon-share.svg" alt="" />
                </div>
                {share &&(
                    <div className="absolute w-63 md:w-55 bg-gray-700 flex items-center gap-4 rounded-bl-md rounded-br-md md:rounded-md py-3 px-7 md:right-28 md:bottom-66">
                        <span className="text-gray-400 uppercase tracking-[3px] text-[11px]">share</span>
                        <img src="./images/icon-facebook.svg" alt="" />
                        <img src="./images/icon-twitter.svg" alt="" />
                        <img src="./images/icon-pinterest.svg" alt="" />
                        <img onClick={()=> setShare(!share)} className="bg-gray-600 flex md:hidden text-white p-2 rounded-full cursor-pointer" src="./images/icon-share.svg" alt="" />
                    </div>
                )}
            </div>
        </div>

        
        

    </div>
)
}
