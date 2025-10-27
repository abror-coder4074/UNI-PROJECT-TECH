import Wrapper from "../layout/wrapper"
import { useContext } from "react"
import { Context } from "../context/context"
import React from "react"

const UPTCourses = () => {
    const { language } = useContext(Context)

    const courses = [
        {
            title: ["Web Development", "Веб-разработка", "Web Development"],
            desc: [
                "Zamonaviy saytlar va web ilovalarni yaratishni o‘rganing",
                "Учитесь создавать современные сайты и веб-приложения",
                "Learn to build modern websites and web apps"
            ],
            icon: "https://cdn-icons-png.flaticon.com/512/5763/5763745.png"
        },
        {
            title: ["Mobile Development", "Мобильная разработка", "Mobile Development"],
            desc: [
                "iOS va Android ilovalarini yaratishni o‘rganing",
                "Создавайте приложения для iOS и Android",
                "Create apps for iOS and Android devices"
            ],
            icon: "https://cdn-icons-png.flaticon.com/512/6188/6188037.png"
        },
        {
            title: ["Security", "Безопасность", "Security"],
            desc: [
                "Kiberxavfsizlik va ma’lumotlarni himoya qilish",
                "Кибербезопасность и защита данных",
                "Learn cybersecurity and data protection"
            ],
            icon: "https://www.shutterstock.com/image-vector/cybersecurity-lock-icon-representing-digital-600nw-2511442247.jpg"
        },
        {
            title: ["Math", "Математика", "Math"],
            desc: [
                "Matematik tushunchalar va analitik fikrlashni rivojlantirish",
                "Математические концепции и развитие аналитического мышления",
                "Develop mathematical skills and analytical thinking"
            ],
            icon: "https://static.vecteezy.com/system/resources/thumbnails/023/862/255/small/book-math-science-education-line-icon-illustration-vector.jpg"
        },
        {
            title: ["Data Analytics", "Аналитика данных", "Data Analytics"],
            desc: [
                "Ma’lumotlarni tahlil qilish va vizualizatsiya qilish",
                "Анализ и визуализация данных",
                "Analyze and visualize data"
            ],
            icon: "https://cdn-icons-png.freepik.com/512/6114/6114221.png"
        },
        {
            title: ["Physics", "Физика", "Physics"],
            desc: [
                "Fizik qonunlar va tajribalar",
                "Законы физики и эксперименты",
                "Learn physics concepts and experiments"
            ],
            icon: "https://png.pngtree.com/png-vector/20220216/ourmid/pngtree-physics-icons-for-education-and-study-on-sketchy-background-vector-png-image_44470262.jpg"
        },
        {
            title: ["English", "Английский", "English"],
            desc: [
                "Ingliz tilini mukammal o‘rganish",
                "Изучение английского языка",
                "Learn English language"
            ],
            icon: "https://cdn-icons-png.flaticon.com/512/197/197374.png"
        },
        {
            title: ["IT Skills", "IT-навыки", "IT Skills"],
            desc: [
                "IT sohasidagi asosiy ko‘nikmalar (algoritmlar, tizimlar)",
                "Основные навыки в IT (алгоритмы, системы)",
                "Learn key IT skills (algorithms, systems)"
            ],
            icon: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
        }
    ]

    return (
        <div id="upt-edu" className="mt-[100px] lg:p-0 p-[15px]">
            <Wrapper>
                <div className="text-center mb-[50px]">
                    <p className="tracking-widest text-[#22C1ED]">UPT EDUCATION</p>
                    <h2 className="text-4xl font-[700] mt-[10px]">
                        Kurslarimiz <i className="fa-solid rotate-45 ml-2 fa-star text-transparent font-extrabold bg-clip-text bg-gradient-to-r text-[28px] from-[#329fbd] to-[#22C1ED]"></i>
                    </h2>
                </div>
                <div className="flex flex-wrap justify-center gap-[30px]">
                    {courses.map((course, index) => (
                        <div key={index} className="border-2 border-[#4A494E] hover:-translate-y-2 transition-all shadow-2xl rounded-2xl py-[25px] px-[20px] w-[300px] bg-[#1D232A]">
                            <img src={course.icon} alt={course.title[language.index]} className="h-[80px] w-[80px] rounded-xl object-cover py-[10px] px-[10px] bg-white mx-auto" />
                            <h1 className="text-xl text-white font-[700] mt-[20px] text-center">{course.title[language.index]}</h1>
                            <p className="text-[16px] text-gray-300 mt-[10px] text-center">{course.desc[language.index]}</p>
                            <p onClick={() => document.getElementById('modal').showModal()} className="mt-[20px] border-2 border-[#4A494E] hover:text-black cursor-pointer rounded-lg hover:bg-white hover:border-0 transition-all flex justify-center items-center h-[50px] w-[50px] mx-auto">
                                <i className="fa-solid text-lg fa-chevron-right"></i>
                            </p>
                        </div>
                    ))}
                </div>
            </Wrapper>
        </div>
    )
}

export default UPTCourses
