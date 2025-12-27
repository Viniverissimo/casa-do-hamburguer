const Header = () => {
  return (
    <div className="bg-[#161410]">
      <div className="mid:w-340 mx-auto flex w-full items-center justify-between p-4 md:p-0">
        <img src="./public/logo.png" alt="" />
        <button className="flex h-8.75 w-32.5 items-center justify-center rounded-sm bg-[#F2DAAC] text-[16px] font-bold">
          Entrar
        </button>
      </div>
    </div>
  );
};

export default Header;
