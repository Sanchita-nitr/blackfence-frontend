import React from "react";
import SaptangLogo from "../../assets/saptagLogo.svg";

const CoverPage = ({ meta }) => {
  return (
    <div className="page w-[794px] h-[1123px] bg-[#FBFBFB] mx-auto shadow-md relative flex flex-col mb-10 border">
      <div className="ml-8 absolute">
        <span className="w-8 h-8 inline-block bg-[#C3DCFF] rounded-sm" />
      </div>
      <div className="flex-1 flex">
        {/* Left main */}
        <div className="flex-1 flex flex-col justify-between">
          <div className="p-16 mt-32">
            <div className="flex items-center gap-6 mb-10">
              {/* <div className="w-24 h-24 border border-[#27436e] rounded-full flex items-center justify-center text-4xl font-medium text-[#27436e]">
                vfs.
              </div> */}
              <div className="text-2xl">
                <div className="font-medium tracking-wide text-[#27436e]">
                  {meta?.clientName ? meta.clientName : "N/A"}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p className=" text-6xl text-[#363636]">Title Name</p>
              <p className="text-6xl font-bold text-[#1E64C8]">
                {meta?.productName ? meta.productName : "N/A"}
              </p>
              <p className="mt-6 text-xl text-[#5E5E5E]">
                {meta?.period?.start ? meta.period.start : "N/A"} -{" "}
                {meta?.period?.end ? meta.period.end : "N/A"}
              </p>
            </div>
          </div>

          <div className="bg-black text-[#FFFFFF] px-16 py-60 w-[587px] h-[509px]">
            <p className="text-[15px] font-bold  text-[#FFFFFF] mb-6">
              Prepared By
            </p>
            <img src={SaptangLogo} alt="Saptang Logo" className="" />
          </div>
        </div>

        {/* Right strip */}
        <div className="w-[104px] h-[699px] bg-[#E4E4E4] relative flex flex-col justify-center items-center">
          <div className="-rotate-90 text-3xl text-[#5E5E5E] whitespace-nowrap font-bold">
            {`Year of Report ${meta?.yearOfReport ? meta.yearOfReport : "N/A"}`}
          </div>
          <div className="">
            <div className="absolute top-20 right-24 w-[35px] h-[40px] bg-black" />
            <div className="absolute top-24 right-20 w-[35px] h-[40px] bg-[#1E64C8]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;
