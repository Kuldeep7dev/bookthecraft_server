import mongoose, { Model } from "mongoose";

export interface userProp {
    name: string;
    email: string;
    password: string;
    role: string;
}

export enum IndianState {
    ANDHRA_PRADESH = "Andhra Pradesh",
    ARUNACHAL_PRADESH = "Arunachal Pradesh",
    ASSAM = "Assam",
    BIHAR = "Bihar",
    CHHATTISGARH = "Chhattisgarh",
    GOA = "Goa",
    GUJARAT = "Gujarat",
    HARYANA = "Haryana",
    HIMACHAL_PRADESH = "Himachal Pradesh",
    JHARKHAND = "Jharkhand",
    KARNATAKA = "Karnataka",
    KERALA = "Kerala",
    MADHYA_PRADESH = "Madhya Pradesh",
    MAHARASHTRA = "Maharashtra",
    MANIPUR = "Manipur",
    MEGHALAYA = "Meghalaya",
    MIZORAM = "Mizoram",
    NAGALAND = "Nagaland",
    ODISHA = "Odisha",
    PUNJAB = "Punjab",
    RAJASTHAN = "Rajasthan",
    SIKKIM = "Sikkim",
    TAMIL_NADU = "Tamil Nadu",
    TELANGANA = "Telangana",
    TRIPURA = "Tripura",
    UTTAR_PRADESH = "Uttar Pradesh",
    UTTARAKHAND = "Uttarakhand",
    WEST_BENGAL = "West Bengal",
};


export enum IndianCity {
    // Andhra Pradesh
    VISAKHAPATNAM = "Visakhapatnam",
    VIJAYAWADA = "Vijayawada",
    GUNTUR = "Guntur",
    TIRUPATI = "Tirupati",
    KURNOOL = "Kurnool",

    // Arunachal Pradesh
    ITANAGAR = "Itanagar",
    NAHARLAGUN = "Naharlagun",
    TAWANG = "Tawang",
    PASIGHAT = "Pasighat",
    ZIRO = "Ziro",

    // Assam
    GUWAHATI = "Guwahati",
    SILCHAR = "Silchar",
    DIBRUGARH = "Dibrugarh",
    JORHAT = "Jorhat",
    TEZPUR = "Tezpur",

    // Bihar
    PATNA = "Patna",
    GAYA = "Gaya",
    BHAGALPUR = "Bhagalpur",
    MUZAFFARPUR = "Muzaffarpur",
    DARBHANGA = "Darbhanga",

    // Chhattisgarh
    RAIPUR = "Raipur",
    BILASPUR = "Bilaspur",
    DURG = "Durg",
    BHILAI = "Bhilai",
    KORBA = "Korba",

    // Goa
    PANAJI = "Panaji",
    MARGAO = "Margao",
    VASCO_DA_GAMA = "Vasco da Gama",
    MAPUSA = "Mapusa",
    PONDA = "Ponda",

    // Gujarat
    AHMEDABAD = "Ahmedabad",
    SURAT = "Surat",
    VADODARA = "Vadodara",
    RAJKOT = "Rajkot",
    BHAVNAGAR = "Bhavnagar",

    // Haryana
    GURUGRAM = "Gurugram",
    FARIDABAD = "Faridabad",
    PANIPAT = "Panipat",
    AMBALA = "Ambala",
    HISAR = "Hisar",

    // Himachal Pradesh
    SHIMLA = "Shimla",
    DHARAMSHALA = "Dharamshala",
    MANDI = "Mandi",
    SOLAN = "Solan",
    KULLU = "Kullu",

    // Jharkhand
    RANCHI = "Ranchi",
    JAMSHEDPUR = "Jamshedpur",
    DHANBAD = "Dhanbad",
    BOKARO = "Bokaro",
    DEOGHAR = "Deoghar",

    // Karnataka
    BENGALURU = "Bengaluru",
    MYSURU = "Mysuru",
    MANGALURU = "Mangaluru",
    HUBBALLI = "Hubballi",
    BELAGAVI = "Belagavi",

    // Kerala
    THIRUVANANTHAPURAM = "Thiruvananthapuram",
    KOCHI = "Kochi",
    KOZHIKODE = "Kozhikode",
    THRISSUR = "Thrissur",
    KOLLAM = "Kollam",

    // Madhya Pradesh
    BHOPAL = "Bhopal",
    INDORE = "Indore",
    JABALPUR = "Jabalpur",
    GWALIOR = "Gwalior",
    UJJAIN = "Ujjain",

    // Maharashtra
    MUMBAI = "Mumbai",
    PUNE = "Pune",
    NAGPUR = "Nagpur",
    NASHIK = "Nashik",
    CHHATRAPATI_SAMBHAJINAGAR = "Chhatrapati Sambhajinagar",

    // Manipur
    IMPHAL = "Imphal",
    THOUBAL = "Thoubal",
    BISHNUPUR = "Bishnupur",
    CHURACHANDPUR = "Churachandpur",
    KAKCHING = "Kakching",

    // Meghalaya
    SHILLONG = "Shillong",
    TURA = "Tura",
    JOWAI = "Jowai",
    NONGPOH = "Nongpoh",
    WILLIAMNAGAR = "Williamnagar",

    // Mizoram
    AIZAWL = "Aizawl",
    LUNGLEI = "Lunglei",
    CHAMPHAI = "Champhai",
    SERCHHIP = "Serchhip",
    KOLASIB = "Kolasib",

    // Nagaland
    KOHIMA = "Kohima",
    DIMAPUR = "Dimapur",
    MOKOKCHUNG = "Mokokchung",
    TUENSANG = "Tuensang",
    WOKHA = "Wokha",

    // Odisha
    BHUBANESWAR = "Bhubaneswar",
    CUTTACK = "Cuttack",
    ROURKELA = "Rourkela",
    SAMBALPUR = "Sambalpur",
    PURI = "Puri",

    // Punjab
    LUDHIANA = "Ludhiana",
    AMRITSAR = "Amritsar",
    JALANDHAR = "Jalandhar",
    PATIALA = "Patiala",
    BATHINDA = "Bathinda",

    // Rajasthan
    JAIPUR = "Jaipur",
    JODHPUR = "Jodhpur",
    UDAIPUR = "Udaipur",
    KOTA = "Kota",
    AJMER = "Ajmer",

    // Sikkim
    GANGTOK = "Gangtok",
    NAMCHI = "Namchi",
    GYALSHING = "Gyalshing",
    MANGAN = "Mangan",
    SORENG = "Soreng",

    // Tamil Nadu
    CHENNAI = "Chennai",
    COIMBATORE = "Coimbatore",
    MADURAI = "Madurai",
    TIRUCHIRAPPALLI = "Tiruchirappalli",
    SALEM = "Salem",

    // Telangana
    HYDERABAD = "Hyderabad",
    WARANGAL = "Warangal",
    NIZAMABAD = "Nizamabad",
    KARIMNAGAR = "Karimnagar",
    KHAMMAM = "Khammam",

    // Tripura
    AGARTALA = "Agartala",
    UDAIPUR_TRIPURA = "Udaipur",
    DHARMANAGAR = "Dharmanagar",
    KAILASHAHAR = "Kailashahar",
    BELONIA = "Belonia",

    // Uttar Pradesh
    LUCKNOW = "Lucknow",
    KANPUR = "Kanpur",
    VARANASI = "Varanasi",
    AGRA = "Agra",
    PRAYAGRAJ = "Prayagraj",

    // Uttarakhand
    DEHRADUN = "Dehradun",
    HARIDWAR = "Haridwar",
    RISHIKESH = "Rishikesh",
    HALDWANI = "Haldwani",
    ROORKEE = "Roorkee",

    // West Bengal
    KOLKATA = "Kolkata",
    HOWRAH = "Howrah",
    DURGAPUR = "Durgapur",
    SILIGURI = "Siliguri",
    ASANSOL = "Asansol",
};

const userSchema = new mongoose.Schema<userProp>({
    name: {
        required: true,
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lower: true,
        trim: true,
    },

    password: {
        type: String,
        required: true,
        trim: true
    },

    role: {
        type: String,
        enum: ["User", "Admin", "SuperAdmin"],
        default: "User"
    }
}, { timestamps: true });

const User = (mongoose.models.User as Model<userProp>) || mongoose.model("User", userSchema);
export default User;