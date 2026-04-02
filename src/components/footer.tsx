import appDownload from "@assets/images/app-download.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <div className="flex fixed bg-white w-[80%] bottom-[0] items-center justify-between p-5">
      <div className="pl-[31px]">
        <p>
          <span className="font-bold text-[16px]">{`Copyright © ${currentYear} Oxygen. `}</span>
          <span>All rights reserved.</span>
        </p>
      </div>
      <div className="flex">
        <img src={appDownload} />
      </div>
    </div>
  );
};

export default Footer;
