import type {
  SchoolLookupResult,
  VillageOption,
} from "@/features/pmb/types/application-form.types";

export const villageOptionsMock: VillageOption[] = [
  {
    id: "3273181003",
    name: "Cicaheum",
    district: "Kiaracondong",
    city: "Kota Bandung",
    province: "Jawa Barat",
    postalCode: "40282",
  },
  {
    id: "3273231002",
    name: "Cicendo",
    district: "Cicendo",
    city: "Kota Bandung",
    province: "Jawa Barat",
    postalCode: "40172",
  },
  {
    id: "3204132005",
    name: "Cicalengka Kulon",
    district: "Cicalengka",
    city: "Kabupaten Bandung",
    province: "Jawa Barat",
    postalCode: "40395",
  },
  {
    id: "3273161005",
    name: "Cisaranten Kulon",
    district: "Arcamanik",
    city: "Kota Bandung",
    province: "Jawa Barat",
    postalCode: "40293",
  },
  {
    id: "3273051004",
    name: "Pasteur",
    district: "Sukajadi",
    city: "Kota Bandung",
    province: "Jawa Barat",
    postalCode: "40161",
  },
];

export const schoolDirectoryMock: SchoolLookupResult[] = [
  {
    npsn: "20219332",
    name: "SMAN 3 Bandung",
    address: "Jl. Belitung No. 8, Merdeka, Kota Bandung, Jawa Barat",
  },
  {
    npsn: "20219254",
    name: "SMKN 4 Bandung",
    address: "Jl. Kliningan No. 6, Turangga, Kota Bandung, Jawa Barat",
  },
  {
    npsn: "20219730",
    name: "MAN 2 Kota Bandung",
    address: "Jl. Desa Cipadung No. 57, Kota Bandung, Jawa Barat",
  },
];

export const religionOptionsMock = [
  "Islam",
  "Kristen",
  "Katolik",
  "Hindu",
  "Buddha",
  "Konghucu",
];

export const countryOptionsMock = [
  "Arab Saudi",
  "Australia",
  "Bangladesh",
  "Malaysia",
  "Singapura",
  "Brunei Darussalam",
  "Thailand",
  "Filipina",
  "Vietnam",
  "Timor-Leste",
  "China",
  "India",
  "Jepang",
  "Kamboja",
  "Korea Selatan",
  "Laos",
  "Myanmar",
  "Pakistan",
  "Papua Nugini",
  "Uni Emirat Arab",
  "Amerika Serikat",
  "Britania Raya",
  "Lainnya",
];
