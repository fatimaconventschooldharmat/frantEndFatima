import logo from "./logo.png"
import search_icon from './search_icon.png'
import nav_cart from "./notifyIcon.png"
import notification_icon from "./notifyIcon.png" // reuse existing notify icon
import menu_icon from "./menu_cart.png"
import profile_icon from "./profile_img.png"
import banner_big from "./SchoolImgBig.png"
import banner_small from "./SchoolImg.png"

import star_icon from "./star_icon.png"
import qualityEducation from "./qualityEducation.png"
import remove_icon from "./remove_icon.png"
import right_arrow_icon from "./right_icon_arrow.png"
import add_icon from "./add_icon.png"
import product_list_icon from './product_list_icon.png'
import order_icon from './order_icon.png'
import upload_logo from './upload_icon.png'
import tofiksir from "./tofiksir.jpeg"
import sahilsir from "./sahilsir.jpeg"
import amanhajrat from "./amanhajrat.jpeg"




export const assets = {
    logo,
    search_icon,
    nav_cart,
    notification_icon,
    menu_icon,
    banner_big,
    banner_small,
    profile_icon,
    star_icon
    , qualityEducation,
    remove_icon,
    right_arrow_icon,
    add_icon,
    product_list_icon,
    order_icon,
    upload_logo,
    tofiksir

}

export const fotterLinks = [
    {
        title: "Quick Links",
        links: [
            { text: "Home", url: "#" },
            { text: "About Our School", url: "#" },
            { text: "Admissions 2024-25", url: "#" },
            { text: "Academic Calendar", url: "#" },
            { text: "School Gallery", url: "#" },
        ],
    },
    {
        title: "Support / Student Corner",
        links: [
            { text: "Student Portal", url: "#" },
            { text: "Parent Guidelines", url: "#" },
            { text: "TC & Document Requests", url: "#" },
            { text: "Fee Structure", url: "#" },
            { text: "Contact us", url: "#" },
        ],
    },
    {
        title: "Follow us",
        links: [
            { text: "Facebook", url: "#" },
            { text: "Twitter", url: "#" },
            { text: "Instagram", url: "#" },
            { text: "LinkedIn", url: "#" },
            { text: "YouTube", url: "#" },
        ],
    }
];

export const teachers = [

    {
        text: "Rahmat Shah",
        path: "rahmatshah",
        image: profile_icon,
        bgColor: "#FEF6DA"
    },
    {
        text: "Noushad Patel",
        path: "noushadpatel",
        image: profile_icon,
        bgColor: "#FEF6DA"
    },
    {
        text: "Sahil Shah",
        path: "sahilshah",
        image: sahilsir,
        bgColor: "#FEF6DA"
    },
    {
        text: "Tofik Shah",
        path: "tofikshah",
        image: tofiksir,
        bgColor: "#FEF6DA"
    },

    {
        text: "Hemant Sir",
        path: "hemantsir",
        image: profile_icon,
        bgColor: "#FEF6DA"
    },
    {
        text: "Arbaj Patel",
        path: "arbajpatel",
        image: profile_icon,
        bgColor: "#FEF6DA"
    },
    {
        text: "Aman Raza Qadri",
        path: "amanraza",
        image: amanhajrat,
        bgColor: "#FEF6DA"
    },
    {
        text: "Sonam Mam",
        path: "sonammam",
        image: profile_icon,
        bgColor: "#FEF6DA"
    },
    {
        text: "Shivani Mam",
        path: "shivanimam",
        image: profile_icon,
        bgColor: "#FEF6DA"
    },
    {
        text: "Minakshi Mam",
        path: "minakshimam",
        image: profile_icon,
        bgColor: "#FEF6DA"
    },
]


export const teachersDetails = [

    {
        path: "rahmatshah",
        name: "Rahmat Shah",
        image: profile_icon,
        subject: "Motivation Speaker",
        Education: "M.A. in Psychology",
        Experience: ["10 years of experience in motivational speaking and counseling."],
        Address: "Chandara Wati Ganj",
        contact: "9876543210",
        about: [
            "10 years of experience in motivational speaking and counseling.",
            "Specializes in student motivation and personal development.",
            "Passionate about helping students achieve their goals."
        ]

    }
    ,
    {
        path: "noushadpatel",
        name: "Noushad Patel",
        image: profile_icon,
        subject: "Hindi",
        Education: "M.A. in Hindi",
        Experience: ["5 years of experience in teaching Hindi."],
        Address: "Chandan Khedi",
        contact: "9876543210",

        about: [
            "5 years of experience in teaching Hindi.",
            "Specializes in Hindi literature and grammar.",
            "Passionate about promoting Hindi language and culture."
        ]
    },
    {
        path: "sahilshah",
        name: "Sahil Shah",
        image: sahilsir,
        subject: "Science & Biology",
        Education: "B. Pharma ",
        Experience: ["5 years of experience in teaching Science & Biology."],
        Address: "chandra Wati Ganj",
        contact: "9977548204",

        about: [
            "5 years of experience in teaching Science & Biology.",
            "Specializes in science and biological concepts.",
            "Passionate about helping students understand scientific principles."
        ]
    },
    {
        path: "tofikshah",
        name: "Tofik Shah",
        image: tofiksir,
        subject: "English",
        Education: "M.A. in English Literature",
        Experience: ["7 years of experience in teaching English."],
        Address: "Chandara Wati Ganj",
        contact: "9876543210",
        about: [
            "7 years of experience in teaching English.",
            "Specializes in English literature and communication skills.",
            "Passionate about helping students improve their English proficiency."
        ]
    },
    {
        path: "hemantsir",
        name: "Hemant Sir",
        image: profile_icon,
        subject: "English Grammer",
        Education: "M.A. in English Literature",
        Experience: ["7 years of experience in teaching English."],
        Address: "Ujjain",
        contact: "9876543210",
        about: [
            "7 years of experience in teaching English.",
            "Specializes in English literature and communication skills.",
            "Passionate about helping students improve their English proficiency."
        ]
    },
    {
        path: "arbajpatel",
        name: "Arbaj Patel",
        image: profile_icon,
        subject: "Mathematics",
        Education: "B. Tech in Computer Science",
        Experience: ["3 years of experience in teaching Mathematics."],
        Address: "Chandan Khedi",
        contact: "7440842972",
        about: [
            "3 years of experience in teaching Mathematics.",
            "Specializes in mathematics and problem-solving.",
            "Passionate about helping students understand mathematical concepts."
        ]
    },
    {
        path: "amanraza",
        name: "Aman Raza Qadri",
        image: amanhajrat,
        subject: "Urdu",
        Education: "M.A. in Urdu",
        Experience: ["5 years of experience in teaching Urdu."],
        Address: "Chandan Khedi",
        contact: "9876543210",
        about: [
            "5 years of experience in teaching Urdu.",
            "Specializes in Urdu literature and poetry.",
            "Passionate about promoting Urdu language and culture."
        ]
    },
    {
        path: "sonammam",
        name: "Sonam Mam",
        image: profile_icon,
        subject: "Sanskrit",
        Education: "M.A. in Sanskrit",
        Experience: ["4 years of experience in teaching Sanskrit."],
        Address: "Chandara Wati Ganj",
        contact: "9876543210",
        about: [
            "4 years of experience in teaching Sanskrit.",
            "Specializes in Sanskrit literature and ancient texts.",
            "Passionate about preserving and promoting Sanskrit language."
        ]

    },
    {
        path: "shivanimam",
        name: "Shivani Mam",
        image: profile_icon,
        subject: "Science",
        Education: "M.A. in Science",
        Experience: ["6 years of experience in teaching Science."],
        Address: "Dharmat",
        contact: "9876543210",
        about: [
            "6 years of experience in teaching Science.",
            "Specializes in scientific concepts and experiments.",
            "Passionate about inspiring students to explore the world of science."
        ]
    },
    {
        path: "minakshimam",
        name: "Minakshi Mam",
        image: profile_icon,
        subject: "Social Science",
        Education: "M.A. in Social Science",
        Experience: ["8 years of experience in teaching Social Science."],
        Address: "Ujjain",
        contact: "9876543210",
        about: [
            "8 years of experience in teaching Social Science.",
            "Specializes in history, geography, and civics.",
            "Passionate about helping students understand societal dynamics."
        ]

    }
]

export const classesData = [
    {
        path: 'nursery',
        title: "Nursery",
        image: tofiksir,
        teacher: "Sonam Mam",
    },
    {
        path: 'LKG',
        title: "LKG",
        image: profile_icon,
        teacher: "Minakshi Mam",
    },
    {
        path: 'UKG',
        title: "UKG",
        image: profile_icon,
        teacher: "Shivani Mam",
    },
    {
        path: 'first',
        title: "Class 1",
        image: profile_icon,
        teacher: "Noushad Patel",
    },
    {
        path: 'second',
        title: "Class 2",
        image: profile_icon,
        teacher: "Arbaj Patel",
    },
    {
        path: 'third',
        title: "Class 3",
        image: profile_icon,
        teacher: "Minakshi Mam",


    },
    {
        path: 'fourth',
        title: "Class 4",
        image: profile_icon,
        teacher: "Hemant Sir",
    },
    {
        path: 'fifth',
        title: "Class 5",
        image: profile_icon,
        teacher: "Sonam Mam",
    },
    {
        path: 'sixth',
        title: "Class 6",
        image: profile_icon,
        teacher: "Arbaj Patel",
    },
    {
        path: 'seventh',
        title: "Class 7",
        image: profile_icon,
        teacher: "Shivani Mam",
    },
    {
        path: 'eighth',
        title: "Class 8",
        image: profile_icon,
        teacher: "Noushad Patel",
    }
]
