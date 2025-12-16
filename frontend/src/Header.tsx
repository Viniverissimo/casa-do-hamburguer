const Header = () =>{
    return (
        <div className="bg-[#161410]">
            <div className=" w-full mid:w-340 p-4 md:p-0 mx-auto flex justify-between items-center">
                <img src="./public/logo.png" alt="" />
                <button className="bg-[#F2DAAC] w-32.5 h-8.75 flex justify-center items-center rounded-sm text-[16px] font-bold">Entrar</button>
            </div>
        </div>
    );
};

export default Header;