import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export const NumberInput = ({
  label = "Phone Number",
  placeholder = "Enter your number",
  sty1 = "",
  sty2 = "",
  onChange,
}) => {
  const [selectedCountry, setSelectedCountry] = useState({
    code: "+91",
    flag: "/flags/in.svg",
  });
  const [open, setOpen] = useState(false);

  const countries = [
    { name: "India", code: "+91", flag: "/flags/in.svg" },
    { name: "United States", code: "+1", flag: "/flags/us.svg" },
    { name: "United Kingdom", code: "+44", flag: "/flags/gb.svg" },
  ];

  return (
    <div
      className={`flex flex-col gap-1.5 text-[14px] text-[#3F4A55] font-medium relative ${sty1}`}
    >
      {/* Label */}
      <label className="xl:text-[14px] lg:text-[12px] md:text-[10px]">
        {label}
      </label>

      {/* Input Box with Flag Dropdown */}
      <div
        className={`flex items-center border border-[#D4D6D9] rounded-lg 
        xl:py-3.5 xl:pl-4 lg:py-3 lg:pl-3.5 py-3 px-2.5 text-[#7D8992] font-normal ${sty2}`}
      >
        {/* Flag + Code Section */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <Image
            src={selectedCountry.flag}
            alt={selectedCountry.code}
            width={22}
            height={16}
            className="rounded-sm"
          />
          <span>{selectedCountry.code}</span>
          <ChevronDown
            className={`w-4 h-4 ml-1 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>

        {/* Divider */}
        <span className="mx-2 border-l border-gray-300 h-5"></span>

        {/* Input Field */}
        <input
          type="number"
          placeholder={placeholder}
          onChange={onChange}
          className="outline-none w-full bg-transparent text-[#7D8992]"
        />

        {/* Dropdown List */}
        {open && (
          <div
            className="absolute top-full mt-2 left-0 w-full bg-white border border-gray-200 rounded-lg shadow-md z-50"
          >
            {countries.map((country) => (
              <div
                key={country.code}
                onClick={() => {
                  setSelectedCountry(country);
                  setOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
              >
                <Image
                  src={country.flag}
                  alt={country.name}
                  width={20}
                  height={14}
                  className="rounded-sm"
                />
                <span className="text-sm text-gray-700">{country.name}</span>
                <span className="ml-auto text-gray-500">{country.code}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
