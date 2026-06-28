export type Student = {
  id: string;
  rollNo: string;
  name: string;
  grade: string;
  section: string;
  guardian: string;
  contact: string;
  attendance: number; // %
  feeStatus: "Paid" | "Pending" | "Overdue";
  avatarColor: string;
};

export type Teacher = {
  id: string;
  name: string;
  subject: string;
  grades: string;
  contact: string;
  experience: string;
  status: "Active" | "On Leave";
};

export type SchoolClass = {
  id: string;
  name: string;
  teacher: string;
  room: string;
  students: number;
  capacity: number;
  schedule: string;
};

export type AttendanceRecord = {
  date: string;
  present: number;
  absent: number;
  late: number;
};

export type FeeRecord = {
  id: string;
  student: string;
  grade: string;
  amount: number;
  due: string;
  status: "Paid" | "Pending" | "Overdue";
};

const colors = ["#e3b341", "#56b8ac", "#d9695f", "#7c9cf0", "#c98ed9"];

export const students: Student[] = [
  { id: "s2", rollNo: "GH-2001", name: "Rudra Nair", grade: "1", section: "C", guardian: "Vihaan Nair", contact: "+91 98350 39256", attendance: 79, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s3", rollNo: "GH-2002", name: "Yash Dixit", grade: "1", section: "C", guardian: "Ishita Dixit", contact: "+91 98704 65302", attendance: 67, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s4", rollNo: "GH-2003", name: "Reyansh Joshi", grade: "1", section: "C", guardian: "Kiara Joshi", contact: "+91 98674 36062", attendance: 63, feeStatus: "Overdue", avatarColor: colors[4] },
  { id: "s5", rollNo: "GH-2004", name: "Aryan Reddy", grade: "1", section: "C", guardian: "Harsh Reddy", contact: "+91 98928 10851", attendance: 79, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s6", rollNo: "GH-2005", name: "Rohan Gupta", grade: "1", section: "A", guardian: "Shaurya Gupta", contact: "+91 98204 22156", attendance: 83, feeStatus: "Pending", avatarColor: colors[0] },
  { id: "s7", rollNo: "GH-2006", name: "Yusuf Lal", grade: "1", section: "C", guardian: "Yusuf Lal", contact: "+91 98926 15695", attendance: 78, feeStatus: "Overdue", avatarColor: colors[3] },
  { id: "s8", rollNo: "GH-2007", name: "Mira Nair", grade: "1", section: "B", guardian: "Tisha Nair", contact: "+91 98665 48427", attendance: 67, feeStatus: "Overdue", avatarColor: colors[4] },
  { id: "s9", rollNo: "GH-2008", name: "Khushi Lal", grade: "1", section: "C", guardian: "Veer Lal", contact: "+91 98821 19116", attendance: 74, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s10", rollNo: "GH-2009", name: "Vedant Desai", grade: "1", section: "A", guardian: "Reyansh Desai", contact: "+91 98489 46434", attendance: 68, feeStatus: "Pending", avatarColor: colors[2] },
  { id: "s11", rollNo: "GH-2010", name: "Anika Rao", grade: "1", section: "A", guardian: "Yusuf Rao", contact: "+91 98818 99593", attendance: 79, feeStatus: "Overdue", avatarColor: colors[0] },

  { id: "s12", rollNo: "GH-2011", name: "Disha Agarwal", grade: "2", section: "C", guardian: "Anika Agarwal", contact: "+91 98267 70589", attendance: 77, feeStatus: "Pending", avatarColor: colors[2] },
  { id: "s13", rollNo: "GH-2012", name: "Tisha Agarwal", grade: "2", section: "C", guardian: "Atharv Agarwal", contact: "+91 98801 52504", attendance: 76, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s14", rollNo: "GH-2013", name: "Kavya Mehta", grade: "2", section: "B", guardian: "Aarohi Mehta", contact: "+91 98374 18675", attendance: 87, feeStatus: "Paid", avatarColor: colors[4] },
  { id: "s15", rollNo: "GH-2014", name: "Khushi Chauhan", grade: "2", section: "A", guardian: "Kabir Chauhan", contact: "+91 98505 94259", attendance: 93, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s16", rollNo: "GH-2015", name: "Ananya Verma", grade: "2", section: "C", guardian: "Riya Verma", contact: "+91 98651 44438", attendance: 97, feeStatus: "Overdue", avatarColor: colors[4] },
  { id: "s17", rollNo: "GH-2016", name: "Tanish Mishra", grade: "2", section: "B", guardian: "Sara Mishra", contact: "+91 98324 28131", attendance: 85, feeStatus: "Pending", avatarColor: colors[3] },
  { id: "s18", rollNo: "GH-2017", name: "Reyansh Ghosh", grade: "2", section: "A", guardian: "Vivaan Ghosh", contact: "+91 98742 30969", attendance: 71, feeStatus: "Overdue", avatarColor: colors[3] },
  { id: "s19", rollNo: "GH-2018", name: "Disha Patel", grade: "2", section: "B", guardian: "Dhruv Patel", contact: "+91 98641 42953", attendance: 91, feeStatus: "Pending", avatarColor: colors[0] },
  { id: "s20", rollNo: "GH-2019", name: "Krishna Bansal", grade: "2", section: "C", guardian: "Khushi Bansal", contact: "+91 98887 94012", attendance: 79, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s21", rollNo: "GH-2020", name: "Navya Malhotra", grade: "2", section: "B", guardian: "Anika Malhotra", contact: "+91 98839 44522", attendance: 62, feeStatus: "Pending", avatarColor: colors[1] },

  { id: "s22", rollNo: "GH-2021", name: "Anya Naik", grade: "3", section: "C", guardian: "Ayaan Naik", contact: "+91 98961 93748", attendance: 81, feeStatus: "Pending", avatarColor: colors[4] },
  { id: "s23", rollNo: "GH-2022", name: "Saanvi Verma", grade: "3", section: "A", guardian: "Veer Verma", contact: "+91 98897 79514", attendance: 96, feeStatus: "Paid", avatarColor: colors[4] },
  { id: "s24", rollNo: "GH-2023", name: "Kabir Khan", grade: "3", section: "A", guardian: "Vihaan Khan", contact: "+91 98999 50306", attendance: 85, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s25", rollNo: "GH-2024", name: "Riya Mishra", grade: "3", section: "A", guardian: "Avni Mishra", contact: "+91 98849 73699", attendance: 67, feeStatus: "Paid", avatarColor: colors[4] },
  { id: "s26", rollNo: "GH-2025", name: "Vedant Verma", grade: "3", section: "C", guardian: "Ishaan Verma", contact: "+91 98662 31643", attendance: 92, feeStatus: "Paid", avatarColor: colors[4] },
  { id: "s27", rollNo: "GH-2026", name: "Ruhi Menon", grade: "3", section: "A", guardian: "Tanish Menon", contact: "+91 98873 36365", attendance: 96, feeStatus: "Overdue", avatarColor: colors[2] },
  { id: "s28", rollNo: "GH-2027", name: "Karan Bansal", grade: "3", section: "B", guardian: "Vihan Bansal", contact: "+91 98629 69177", attendance: 90, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s29", rollNo: "GH-2028", name: "Kiara Patel", grade: "3", section: "A", guardian: "Rohan Patel", contact: "+91 98667 40161", attendance: 99, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s30", rollNo: "GH-2029", name: "Aarav Patel", grade: "3", section: "C", guardian: "Dev Patel", contact: "+91 98334 18834", attendance: 65, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s31", rollNo: "GH-2030", name: "Arjun Chopra", grade: "3", section: "B", guardian: "Riya Chopra", contact: "+91 98319 80678", attendance: 93, feeStatus: "Paid", avatarColor: colors[4] },

  { id: "s32", rollNo: "GH-2031", name: "Avni Khan", grade: "4", section: "B", guardian: "Riya Khan", contact: "+91 98294 22363", attendance: 88, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s33", rollNo: "GH-2032", name: "Yusuf Malhotra", grade: "4", section: "B", guardian: "Aryan Malhotra", contact: "+91 98789 95649", attendance: 65, feeStatus: "Overdue", avatarColor: colors[0] },
  { id: "s34", rollNo: "GH-2033", name: "Vivaan Bhat", grade: "4", section: "B", guardian: "Raghav Bhat", contact: "+91 98354 35112", attendance: 68, feeStatus: "Paid", avatarColor: colors[4] },
  { id: "s35", rollNo: "GH-2034", name: "Harsh Verma", grade: "4", section: "A", guardian: "Tanish Verma", contact: "+91 98573 42742", attendance: 79, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s36", rollNo: "GH-2035", name: "Aarohi Lal", grade: "4", section: "C", guardian: "Pihu Lal", contact: "+91 98151 95477", attendance: 68, feeStatus: "Pending", avatarColor: colors[0] },
  { id: "s37", rollNo: "GH-2036", name: "Reyansh Naik", grade: "4", section: "A", guardian: "Vihaan Naik", contact: "+91 98516 73653", attendance: 72, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s38", rollNo: "GH-2037", name: "Ruhi Bhat", grade: "4", section: "A", guardian: "Ishita Bhat", contact: "+91 98488 10282", attendance: 72, feeStatus: "Pending", avatarColor: colors[2] },
  { id: "s39", rollNo: "GH-2038", name: "Tisha Hegde", grade: "4", section: "B", guardian: "Siya Hegde", contact: "+91 98533 82845", attendance: 80, feeStatus: "Overdue", avatarColor: colors[3] },
  { id: "s40", rollNo: "GH-2039", name: "Shaurya Joshi", grade: "4", section: "A", guardian: "Navya Joshi", contact: "+91 98693 81066", attendance: 65, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s41", rollNo: "GH-2040", name: "Vivaan Mehta", grade: "4", section: "B", guardian: "Sara Mehta", contact: "+91 98973 79615", attendance: 94, feeStatus: "Paid", avatarColor: colors[0] },

  { id: "s42", rollNo: "GH-2041", name: "Anya Patel", grade: "5", section: "A", guardian: "Pihu Patel", contact: "+91 98709 18907", attendance: 66, feeStatus: "Overdue", avatarColor: colors[1] },
  { id: "s43", rollNo: "GH-2042", name: "Karan Nair", grade: "5", section: "C", guardian: "Khushi Nair", contact: "+91 98692 87924", attendance: 77, feeStatus: "Paid", avatarColor: colors[4] },
  { id: "s44", rollNo: "GH-2043", name: "Reyansh Malhotra", grade: "5", section: "C", guardian: "Om Malhotra", contact: "+91 98635 51467", attendance: 98, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s45", rollNo: "GH-2044", name: "Om Chauhan", grade: "5", section: "A", guardian: "Kabir Chauhan", contact: "+91 98505 27154", attendance: 78, feeStatus: "Overdue", avatarColor: colors[2] },
  { id: "s46", rollNo: "GH-2045", name: "Nikhil Krishnan", grade: "5", section: "A", guardian: "Tisha Krishnan", contact: "+91 98569 91416", attendance: 62, feeStatus: "Pending", avatarColor: colors[0] },
  { id: "s47", rollNo: "GH-2046", name: "Arjun Singh", grade: "5", section: "C", guardian: "Myra Singh", contact: "+91 98235 55745", attendance: 78, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s48", rollNo: "GH-2047", name: "Veer Desai", grade: "5", section: "B", guardian: "Anika Desai", contact: "+91 98820 49651", attendance: 96, feeStatus: "Pending", avatarColor: colors[4] },
  { id: "s49", rollNo: "GH-2048", name: "Aarav Bansal", grade: "5", section: "C", guardian: "Kavya Bansal", contact: "+91 98779 23577", attendance: 81, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s50", rollNo: "GH-2049", name: "Krishna Mishra", grade: "5", section: "C", guardian: "Ayaan Mishra", contact: "+91 98259 45697", attendance: 97, feeStatus: "Paid", avatarColor: colors[4] },
  { id: "s51", rollNo: "GH-2050", name: "Myra Chauhan", grade: "5", section: "A", guardian: "Rohan Chauhan", contact: "+91 98617 74032", attendance: 78, feeStatus: "Paid", avatarColor: colors[0] },

  { id: "s52", rollNo: "GH-2051", name: "Reyansh Agarwal", grade: "6", section: "B", guardian: "Tanish Agarwal", contact: "+91 98103 53719", attendance: 64, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s53", rollNo: "GH-2052", name: "Anika Dixit", grade: "6", section: "C", guardian: "Harsh Dixit", contact: "+91 98674 11267", attendance: 89, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s54", rollNo: "GH-2053", name: "Ishita Verma", grade: "6", section: "A", guardian: "Mira Verma", contact: "+91 98696 82420", attendance: 85, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s55", rollNo: "GH-2054", name: "Ishaan Mehta", grade: "6", section: "B", guardian: "Aadhya Mehta", contact: "+91 98466 37535", attendance: 64, feeStatus: "Overdue", avatarColor: colors[1] },
  { id: "s56", rollNo: "GH-2055", name: "Om Nair", grade: "6", section: "C", guardian: "Yusuf Nair", contact: "+91 98735 30257", attendance: 88, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s57", rollNo: "GH-2056", name: "Aarohi Hegde", grade: "6", section: "B", guardian: "Diya Hegde", contact: "+91 98283 53540", attendance: 63, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s58", rollNo: "GH-2057", name: "Pari Iyer", grade: "6", section: "C", guardian: "Siya Iyer", contact: "+91 98491 15075", attendance: 68, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s59", rollNo: "GH-2058", name: "Saanvi Kapoor", grade: "6", section: "B", guardian: "Vanya Kapoor", contact: "+91 98412 39831", attendance: 84, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s60", rollNo: "GH-2059", name: "Om Joshi", grade: "6", section: "B", guardian: "Karan Joshi", contact: "+91 98985 19099", attendance: 79, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s61", rollNo: "GH-2060", name: "Vihan Chopra", grade: "6", section: "C", guardian: "Karan Chopra", contact: "+91 98439 13617", attendance: 96, feeStatus: "Paid", avatarColor: colors[2] },

  { id: "s62", rollNo: "GH-2061", name: "Diya Kumar", grade: "7", section: "A", guardian: "Ananya Kumar", contact: "+91 98710 66959", attendance: 68, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s63", rollNo: "GH-2062", name: "Tanish Menon", grade: "7", section: "A", guardian: "Anya Menon", contact: "+91 98690 34914", attendance: 86, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s64", rollNo: "GH-2063", name: "Dev Malhotra", grade: "7", section: "C", guardian: "Aarav Malhotra", contact: "+91 98803 97900", attendance: 96, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s65", rollNo: "GH-2064", name: "Tanish Patel", grade: "7", section: "B", guardian: "Om Patel", contact: "+91 98779 26334", attendance: 82, feeStatus: "Overdue", avatarColor: colors[2] },
  { id: "s66", rollNo: "GH-2065", name: "Anya Desai", grade: "7", section: "B", guardian: "Om Desai", contact: "+91 98512 48752", attendance: 82, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s67", rollNo: "GH-2066", name: "Saanvi Malhotra", grade: "7", section: "B", guardian: "Om Malhotra", contact: "+91 98730 84593", attendance: 73, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s68", rollNo: "GH-2067", name: "Zara Kapoor", grade: "7", section: "B", guardian: "Aarav Kapoor", contact: "+91 98315 66346", attendance: 80, feeStatus: "Pending", avatarColor: colors[4] },
  { id: "s69", rollNo: "GH-2068", name: "Vihan Krishnan", grade: "7", section: "B", guardian: "Nikhil Krishnan", contact: "+91 98791 38010", attendance: 90, feeStatus: "Pending", avatarColor: colors[3] },
  { id: "s70", rollNo: "GH-2069", name: "Siya Mishra", grade: "7", section: "C", guardian: "Siya Mishra", contact: "+91 98774 21114", attendance: 72, feeStatus: "Paid", avatarColor: colors[4] },
  { id: "s71", rollNo: "GH-2070", name: "Om Agarwal", grade: "7", section: "B", guardian: "Meher Agarwal", contact: "+91 98938 40784", attendance: 67, feeStatus: "Overdue", avatarColor: colors[2] },

  { id: "s72", rollNo: "GH-2071", name: "Kiara Hegde", grade: "8", section: "A", guardian: "Saanvi Hegde", contact: "+91 98147 42092", attendance: 63, feeStatus: "Pending", avatarColor: colors[4] },
  { id: "s73", rollNo: "GH-2072", name: "Pihu Ghosh", grade: "8", section: "B", guardian: "Arjun Ghosh", contact: "+91 98744 85454", attendance: 88, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s74", rollNo: "GH-2073", name: "Ira Bhat", grade: "8", section: "A", guardian: "Riya Bhat", contact: "+91 98868 23970", attendance: 62, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s75", rollNo: "GH-2074", name: "Diya Hegde", grade: "8", section: "C", guardian: "Atharv Hegde", contact: "+91 98151 83060", attendance: 91, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s76", rollNo: "GH-2075", name: "Nikhil Verma", grade: "8", section: "B", guardian: "Aarohi Verma", contact: "+91 98672 88047", attendance: 95, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s77", rollNo: "GH-2076", name: "Meher Kapoor", grade: "8", section: "C", guardian: "Raghav Kapoor", contact: "+91 98950 81810", attendance: 89, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s78", rollNo: "GH-2077", name: "Sai Lal", grade: "8", section: "B", guardian: "Tara Lal", contact: "+91 98869 42406", attendance: 78, feeStatus: "Overdue", avatarColor: colors[2] },
  { id: "s79", rollNo: "GH-2078", name: "Vedant Ghosh", grade: "8", section: "B", guardian: "Naina Ghosh", contact: "+91 98381 67654", attendance: 77, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s80", rollNo: "GH-2079", name: "Riya Gupta", grade: "8", section: "B", guardian: "Rohan Gupta", contact: "+91 98182 28136", attendance: 96, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s81", rollNo: "GH-2080", name: "Dhruv Chauhan", grade: "8", section: "C", guardian: "Shaurya Chauhan", contact: "+91 98165 64377", attendance: 75, feeStatus: "Pending", avatarColor: colors[2] },

  { id: "s82", rollNo: "GH-2081", name: "Mira Pillai", grade: "9", section: "A", guardian: "Aryan Pillai", contact: "+91 98952 65069", attendance: 75, feeStatus: "Pending", avatarColor: colors[4] },
  { id: "s83", rollNo: "GH-2082", name: "Atharv Sharma", grade: "9", section: "C", guardian: "Pihu Sharma", contact: "+91 98588 10772", attendance: 86, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s84", rollNo: "GH-2083", name: "Vihaan Bhat", grade: "9", section: "B", guardian: "Pihu Bhat", contact: "+91 98865 81582", attendance: 96, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s85", rollNo: "GH-2084", name: "Ira Reddy", grade: "9", section: "B", guardian: "Pari Reddy", contact: "+91 98129 60968", attendance: 93, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s86", rollNo: "GH-2085", name: "Raghav Iyer", grade: "9", section: "B", guardian: "Aaradhya Iyer", contact: "+91 98737 80008", attendance: 70, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s87", rollNo: "GH-2086", name: "Sara Kumar", grade: "9", section: "A", guardian: "Om Kumar", contact: "+91 98758 66179", attendance: 67, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s88", rollNo: "GH-2087", name: "Diya Mehta", grade: "9", section: "B", guardian: "Ananya Mehta", contact: "+91 98316 69598", attendance: 82, feeStatus: "Paid", avatarColor: colors[2] },
  { id: "s89", rollNo: "GH-2088", name: "Vihaan Mishra", grade: "9", section: "B", guardian: "Dhruv Mishra", contact: "+91 98358 20735", attendance: 88, feeStatus: "Pending", avatarColor: colors[0] },
  { id: "s90", rollNo: "GH-2089", name: "Sai Singh", grade: "9", section: "B", guardian: "Vivaan Singh", contact: "+91 98765 18993", attendance: 76, feeStatus: "Overdue", avatarColor: colors[0] },
  { id: "s91", rollNo: "GH-2090", name: "Vihaan Sharma", grade: "9", section: "A", guardian: "Riya Sharma", contact: "+91 98736 29973", attendance: 63, feeStatus: "Paid", avatarColor: colors[1] },

  { id: "s92", rollNo: "GH-2091", name: "Tara Bansal", grade: "10", section: "C", guardian: "Krishna Bansal", contact: "+91 98576 43586", attendance: 75, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s93", rollNo: "GH-2092", name: "Disha Menon", grade: "10", section: "C", guardian: "Sai Menon", contact: "+91 98896 31465", attendance: 69, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s94", rollNo: "GH-2093", name: "Sara Sharma", grade: "10", section: "B", guardian: "Tisha Sharma", contact: "+91 98793 59192", attendance: 98, feeStatus: "Pending", avatarColor: colors[1] },
  { id: "s95", rollNo: "GH-2094", name: "Arjun Kumar", grade: "10", section: "C", guardian: "Atharv Kumar", contact: "+91 98204 49529", attendance: 77, feeStatus: "Overdue", avatarColor: colors[4] },
  { id: "s96", rollNo: "GH-2095", name: "Aarohi Nair", grade: "10", section: "C", guardian: "Siya Nair", contact: "+91 98455 79827", attendance: 64, feeStatus: "Pending", avatarColor: colors[2] },
  { id: "s97", rollNo: "GH-2096", name: "Aarav Lal", grade: "10", section: "B", guardian: "Aryan Lal", contact: "+91 98543 57472", attendance: 68, feeStatus: "Overdue", avatarColor: colors[3] },
  { id: "s98", rollNo: "GH-2097", name: "Dev Verma", grade: "10", section: "A", guardian: "Tanish Verma", contact: "+91 98766 45400", attendance: 95, feeStatus: "Pending", avatarColor: colors[4] },
  { id: "s99", rollNo: "GH-2098", name: "Vedant Khan", grade: "10", section: "B", guardian: "Nikhil Khan", contact: "+91 98374 52245", attendance: 99, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s100", rollNo: "GH-2099", name: "Pari Mishra", grade: "10", section: "A", guardian: "Harsh Mishra", contact: "+91 98683 89997", attendance: 91, feeStatus: "Overdue", avatarColor: colors[3] },
  { id: "s101", rollNo: "GH-2100", name: "Rohan Sharma", grade: "10", section: "B", guardian: "Ira Sharma", contact: "+91 98599 37802", attendance: 73, feeStatus: "Paid", avatarColor: colors[2] },

  { id: "s102", rollNo: "GH-2101", name: "Khushi Menon", grade: "11", section: "B", guardian: "Atharv Menon", contact: "+91 98110 77715", attendance: 97, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s103", rollNo: "GH-2102", name: "Riya Dixit", grade: "11", section: "B", guardian: "Aryan Dixit", contact: "+91 98876 41499", attendance: 97, feeStatus: "Overdue", avatarColor: colors[3] },
  { id: "s104", rollNo: "GH-2103", name: "Vihan Chauhan", grade: "11", section: "B", guardian: "Ira Chauhan", contact: "+91 98195 48566", attendance: 63, feeStatus: "Paid", avatarColor: colors[3] },
  { id: "s105", rollNo: "GH-2104", name: "Atharv Reddy", grade: "11", section: "C", guardian: "Aadhya Reddy", contact: "+91 98477 72031", attendance: 99, feeStatus: "Pending", avatarColor: colors[4] },
  { id: "s106", rollNo: "GH-2105", name: "Rohan Rao", grade: "11", section: "B", guardian: "Atharv Rao", contact: "+91 98413 42951", attendance: 79, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s107", rollNo: "GH-2106", name: "Raghav Joshi", grade: "11", section: "A", guardian: "Kabir Joshi", contact: "+91 98880 34267", attendance: 96, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s108", rollNo: "GH-2107", name: "Sai Khan", grade: "11", section: "C", guardian: "Pari Khan", contact: "+91 98878 78765", attendance: 99, feeStatus: "Pending", avatarColor: colors[2] },
  { id: "s109", rollNo: "GH-2108", name: "Ayaan Kapoor", grade: "11", section: "B", guardian: "Saanvi Kapoor", contact: "+91 98469 33519", attendance: 76, feeStatus: "Paid", avatarColor: colors[0] },
  { id: "s110", rollNo: "GH-2109", name: "Dev Singh", grade: "11", section: "B", guardian: "Ishaan Singh", contact: "+91 98155 82529", attendance: 64, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s111", rollNo: "GH-2110", name: "Rudra Lal", grade: "11", section: "B", guardian: "Vihaan Lal", contact: "+91 98993 11607", attendance: 68, feeStatus: "Pending", avatarColor: colors[2] },

  { id: "s112", rollNo: "GH-2111", name: "Tara Khan", grade: "12", section: "B", guardian: "Harsh Khan", contact: "+91 98152 43092", attendance: 73, feeStatus: "Pending", avatarColor: colors[0] },
  { id: "s113", rollNo: "GH-2112", name: "Kavya Patel", grade: "12", section: "B", guardian: "Karan Patel", contact: "+91 98690 92502", attendance: 66, feeStatus: "Overdue", avatarColor: colors[0] },
  { id: "s114", rollNo: "GH-2113", name: "Shaurya Verma", grade: "12", section: "C", guardian: "Aarohi Verma", contact: "+91 98187 42530", attendance: 81, feeStatus: "Paid", avatarColor: colors[4] },
  { id: "s115", rollNo: "GH-2114", name: "Vihaan Malhotra", grade: "12", section: "C", guardian: "Disha Malhotra", contact: "+91 98894 78494", attendance: 76, feeStatus: "Pending", avatarColor: colors[3] },
  { id: "s116", rollNo: "GH-2115", name: "Vanya Pillai", grade: "12", section: "C", guardian: "Aadhya Pillai", contact: "+91 98412 84531", attendance: 89, feeStatus: "Pending", avatarColor: colors[0] },
  { id: "s117", rollNo: "GH-2116", name: "Meher Dixit", grade: "12", section: "A", guardian: "Ayaan Dixit", contact: "+91 98370 96563", attendance: 75, feeStatus: "Paid", avatarColor: colors[1] },
  { id: "s118", rollNo: "GH-2117", name: "Riya Iyer", grade: "12", section: "A", guardian: "Zara Iyer", contact: "+91 98102 63545", attendance: 72, feeStatus: "Pending", avatarColor: colors[4] },
  { id: "s119", rollNo: "GH-2118", name: "Tara Desai", grade: "12", section: "A", guardian: "Aditya Desai", contact: "+91 98823 47056", attendance: 80, feeStatus: "Overdue", avatarColor: colors[3] },
  { id: "s120", rollNo: "GH-2119", name: "Arjun Bansal", grade: "12", section: "B", guardian: "Kiara Bansal", contact: "+91 98777 35928", attendance: 99, feeStatus: "Pending", avatarColor: colors[0] },
  { id: "s121", rollNo: "GH-2120", name: "Mira Reddy", grade: "12", section: "A", guardian: "Vihan Reddy", contact: "+91 98946 28643", attendance: 79, feeStatus: "Paid", avatarColor: colors[0] },
];
export const teachers: Teacher[] = [
  { id: "t1", name: "Dr. Lalitha Menon", subject: "Mathematics", grades: "9 – 12", contact: "lalitha.menon@greenfield.edu", experience: "14 yrs", status: "Active" },
  { id: "t2", name: "Mr. Rakesh Kumar", subject: "Physics", grades: "10 – 12", contact: "rakesh.kumar@greenfield.edu", experience: "9 yrs", status: "Active" },
  { id: "t3", name: "Ms. Fatima Sheikh", subject: "English Literature", grades: "8 – 11", contact: "fatima.sheikh@greenfield.edu", experience: "6 yrs", status: "On Leave" },
  { id: "t4", name: "Mr. Devendra Rao", subject: "History", grades: "8 – 10", contact: "devendra.rao@greenfield.edu", experience: "11 yrs", status: "Active" },
  { id: "t5", name: "Ms. Priyanka Singh", subject: "Biology", grades: "9 – 12", contact: "priyanka.singh@greenfield.edu", experience: "5 yrs", status: "Active" },
  { id: "t6", name: "Mr. Thomas Abraham", subject: "Computer Science", grades: "9 – 12", contact: "thomas.abraham@greenfield.edu", experience: "8 yrs", status: "Active" },
];

export const classes: SchoolClass[] = [
  { id: "c1", name: "Grade 8 — Section A", teacher: "Mr. Devendra Rao", room: "Room 201", students: 32, capacity: 35, schedule: "Mon–Fri · 8:00–14:00" },
  { id: "c2", name: "Grade 9 — Section B", teacher: "Ms. Priyanka Singh", room: "Room 105", students: 28, capacity: 30, schedule: "Mon–Fri · 8:00–14:00" },
  { id: "c3", name: "Grade 10 — Section A", teacher: "Dr. Lalitha Menon", room: "Room 302", students: 34, capacity: 35, schedule: "Mon–Fri · 8:30–14:30" },
  { id: "c4", name: "Grade 11 — Section C", teacher: "Mr. Rakesh Kumar", room: "Lab 2", students: 26, capacity: 30, schedule: "Mon–Fri · 8:30–15:00" },
  { id: "c5", name: "Grade 12 — Section D", teacher: "Mr. Thomas Abraham", room: "Lab 1", students: 24, capacity: 28, schedule: "Mon–Fri · 9:00–15:30" },
];

export const attendanceTrend: AttendanceRecord[] = [
  { date: "Mon", present: 612, absent: 28, late: 14 },
  { date: "Tue", present: 598, absent: 40, late: 16 },
  { date: "Wed", present: 631, absent: 19, late: 9 },
  { date: "Thu", present: 605, absent: 33, late: 21 },
  { date: "Fri", present: 588, absent: 47, late: 18 },
];

export const fees: FeeRecord[] = [
  { id: "f1", student: "Kabir Mehta", grade: "10-A", amount: 18500, due: "2026-06-30", status: "Pending" },
  { id: "f2", student: "Arjun Nair", grade: "9-B", amount: 17200, due: "2026-05-15", status: "Overdue" },
  { id: "f3", student: "Myra Iyer", grade: "11-C", amount: 21000, due: "2026-06-28", status: "Pending" },
  { id: "f4", student: "Saanvi Reddy", grade: "8-A", amount: 16800, due: "2026-05-10", status: "Overdue" },
  { id: "f5", student: "Riya Desai", grade: "12-D", amount: 23500, due: "2026-07-05", status: "Pending" },
];

export const dashboardStats = {
  totalStudents: 1284,
  totalTeachers: 62,
  totalClasses: 38,
  avgAttendance: 91.4,
  feesCollectedPct: 78,
  upcomingEvents: [
    { name: "Mid-term Examinations", date: "Jul 6 – Jul 12" },
    { name: "Parent–Teacher Meet", date: "Jul 18" },
    { name: "Annual Sports Day", date: "Aug 2" },
  ],
};
