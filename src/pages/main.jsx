import Wrapper from "../layout/wrapper"
import logo from "../assets/logo.png"

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/pagination';
import 'swiper/css';

import { Pagination } from 'swiper/modules';
import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { Context } from "../context/context";
import axios from "axios";
import { api_key } from "../content/env";


const Main = () => {

    const {language} = useContext(Context)

    const title1 =  ["Sizning raqamli", "Ваш партнер", "Your partner"]
    const title2 =  ["yuksalishingiz", "в цифровой", "in digital"]
    const title3 =  ["ko'makchisi", "эволюции", "evolution"]

    const desc =  ["Biz sizga har doim yordam berishdan mamnun bo'ladigan tajribali dasturchilar jamoasimiz.", "Мы команда профессиональных разработчиков, которые рады помочь вам всегда.", "We are professional developers who are always happy to help you."]

    const checkProjects = ["Loyihalarni ko'rish", "Посмотреть проекты", "Check projects"]

    const startUpCount = ["START UPLAR", "СТАРТ АПОВ", "START UPS"]

    const partners = ["BIZNING HAMKORLARIMIZ", "НАШИ ПАРТНЕРЫ", "OUR PARTNERS"]

    const service = ["XIZMATLAR", "СЕРВИС", "SERVICE"]

    const offer = ["BIZ TAKLIF QILAMIZ", "МЫ ПРЕДЛОГАЕМ", "WE OFFER"]

    const offer2 = ["Biz sizga qanday xizmatlar taklif qilolamiz.", "Что мы можем предлогать вам.", "What can we offer you?"]

    const orderBtn = ["Buyurtma berish", "Заказать", "Order"]

    const projects = ["LOYIHALAR", "НАШИ РАБОТЫ", "OUR PROJECTS"]

    const mainProjects = ["BIZNING ENG YORQIN LOYIHALARIMIZ", "НАШИ САМЫЕ ЯРКИЕ РАБОТЫ", "OUR MAIN PROJECTS"]

    const allProjects = ["Bu yerda faqatgina eng yorqin loyihalarimiz namoyish qilingan, ", "Здесь отмечены только самые лучшие, но вы можете посмотреть", "Only the best ones are highlighted here, but you can see them"]

    const allBtn = ["bu yerdagi esa barchasini ko'rishingiz mumkin", "все", "all"]

    const seeAll = ["Barchasini ko'rish", "Посмотреть все", "See all"]


    const serviceData = [
        [
            [
                "Mobil ilovalar",
                "Мобильные приложения",
                "Mobile apps"
            ],
            [
                "Mobil ilovalar smartfonlar, planshetlar yoki boshqa mobil qurilmalarda ishlashga mo‘ljallangan ilovalar bo‘lib, platformalar uchun foydalanuvchilarga qulay interfeysdir.",
                "Программные приложения, предназначенные для работы на смартфонах, мобильных устройствах, с удобным интерфейсом.",
                "Mobile apps are software applications designed to run on smartphones, tablets, or other mobile devices, a user-friendly interface optimized for mobile platforms."
            ]
        ],
        [
            [
                "Veb saytlar",
                "Веб сайты",
                "Web sites"
            ],
            [
                "Internetda joylashtirilgan raqamli platformalar bo'lib, foydalanuvchilarga ma'lumot, xizmatlar yoki interaktiv tajribalarni taqdim etadigan o'zaro bog'langan veb-sahifalardan iborat.",
                "Платформы, размещенные в Интернете и состоящие из взаимосвязанных веб-страниц, которые предоставляют пользователям информацию, услуги.",
                "Websites are digital platforms hosted on the internet, consisting of interconnected web pages that provide information, services, or interactive experiences to users"
            ]
        ],
        [
            [
                "Back-end xizmatlari",
                "Услуги Бек-энда",
                "Back-end services"
            ],
            [
                "Back-end xizmatlariga ilovalarning backendlarini ishlab chiqish, API yaratish, ma'lumotlar bazasi konfiguratsiyasi va tashqi tizimlar bilan integratsiya kiradi.",
                "Услуги бек-энда включают разработку серверной части приложений, создание API, настройку баз данных и интеграцию с внешними системами.",
                "Back-end services include application backend development, API creation, database configuration, and integration with external systems."
            ]
        ],
        [
            [
                "Kompyuter uchun ilovalar",
                "Программы для компьютера",
                "PC apps"
            ],
            [
                "Kompyuter ilovalari yoki kompyuter ilovalari shaxsiy kompyuterlarda ishlash uchun mo'ljallangan dasturiy ta'minot dasturlari.",
                "Приложения для ПК или компьютерные приложения — это программы, предназначенные для работы на персональных компьютерах.",
                "PC apps, or computer applications, are software programs designed to run on personal computers."
            ]
        ],
        [
            [
                "Mobil va veb dizaynlar",
                "Мобильные и веб дизайны",
                "Mobile & Web designs"
            ],
            [
                "Mobil va veb-dizaynlar ilovalar va veb-saytlar uchun foydalanuvchilarga qulay, vizual jozibador interfeyslarni yaratishga qaratilgan.",
                "Мобильный и веб-дизайн направлен на создание удобных и визуально привлекательных интерфейсов для приложений и веб-сайтов.",
                "Mobile & web designs focus on creating user-friendly, visually appealing interfaces for apps and websites."
            ]
        ],
        [
            [
                "Telegram uchun botlar",
                "Боты для телеграма",
                "Telegram bots"
            ],
            [
                "Telegram botlari - bu Telegram xabar almashish ilovasida ishlaydigan avtomatlashtirilgan dasturlar",
                "Боты Telegram — это автоматизированные программы, которые запускаются в приложении обмена сообщениями Telegram.",
                "Telegram bots are automated programs that run within the Telegram messaging app"
            ]
        ],
    ]

    const [projectsData, setProjects] = useState([])

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get(`${api_key}api/v1/`).then(res => {
            setProjects(res.data)      
            setLoading(false)      
        })
    }, [])

    return (
        <div>
            <div>
                <Wrapper>
                    <div>
                        <div data-aos="fade-right" className="mt-[100px] p-[10px] lg:p-0">
                            <h1 className="font-[900] text-5xl lg:text-8xl">{title1[language.index]} <i className="fa-solid rotate-45 ml-5 fa-star text-transparent font-extrabold bg-clip-text bg-gradient-to-r text-[50px] from-[#329fbd] to-[#22C1ED]"></i></h1>
                            <h1 className="font-[900] text-5xl lg:text-8xl mt-[20px]"><span className="text-transparent font-extrabold bg-clip-text bg-gradient-to-r from-[#329fbd] to-[#22C1ED]">{title2[language.index]}  </span></h1>
                            <h1 className="font-[900] text-5xl lg:text-8xl mt-[20px]">{title3[language.index]}<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#329fbd] to-[#22C1ED]">.</span></h1>
                        </div>
                        <div className="p-[15px] lg:p-0">
                            <p className="opacity-80 text-[18px] lg:text-[22px] max-w-[720px] mt-[30px]">{desc[language.index]}</p>
                        </div>
                        <div className="mt-[50px] flex justify-start flex-col lg:flex-row items-center gap-[45px]">
                            <div>
                                <Link to={"/projects"} className="btn btn-ghost border-[#22C1ED] hover:bg-[#22C1ED] hover:text-[#121212] btn-primary">{checkProjects[language.index]} <i className="fa-solid fa-chevron-right"></i></Link>
                            </div>
                            {/* <div className="flex items-center">
                                <div className="avatar-group -space-x-4">
                                    <div className="avatar">
                                        <div className="w-12">
                                            <a href="https://www.youtube.com/@arashovTrader" target="_blank">
                                                <img src={"https://i.ibb.co/XxLKW4D/Background-Silver.png"} />
                                            </a>
                                        </div>
                                    </div>
                                    <div className="avatar">
                                        <div className="w-12">
                                            <a href="https://promgarelka.uz/" target="_blank">
                                                <img className="bg-white p-2" src={"https://i.ibb.co/XxLKW4D/Background-Silver.png"} />
                                            </a>
                                        </div>
                                    </div>
                                    <div className="avatar">
                                        <div className="w-12">
                                            <a href="https://rightbook.netlify.app/" target="_blank">
                                                <img className="bg-black" src={"https://i.ibb.co/XxLKW4D/Background-Silver.png"} />   
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <p className="-mb-1 text-gray text-xl">30+</p>
                                    <p className="text-gray text-lg uppercase">{startUpCount[language.index]}</p>
                                </div>
                            </div> */}
                        </div>
                        {/* <div className="mt-[100px]">
                            <p className="text-center font-[700] text-xl uppercase">{partners[language.index]}</p>
                            <div className="flex justify-between gap-[5px] lg:gap-[35px] items-center flex-col lg:flex-row">
                                <a href="https://nadix.vercel.app/" target="_blank" className="mt-[25px] shadow-2xl">
                                    <div className="hover:scale-105 transition-all cursor-pointer border-2 rounded-xl border-[#282631] py-[8px] px-[20px] w-fit">
                                        <img src={"https://i.ibb.co/XxLKW4D/Background-Silver.png"} alt="logo" className="h-[105px] w-[200px] object-cover" />
                                    </div>
                                </a>
                                <a href="https://arashov.uz/" target="_blank" className="mt-[25px] shadow-2xl">
                                    <div className="hover:scale-105 transition-all cursor-pointer border-2 rounded-xl border-[#282631] py-[8px] px-[20px] w-fit">
                                        <img src={"https://i.ibb.co/XxLKW4D/Background-Silver.png"} alt="logo" className="h-[105px] w-[200px] py-[25px] object-cover" />
                                    </div>
                                </a>
                                <a href="https://rightbook.netlify.app/" target="_blank" className="mt-[25px] shadow-2xl">
                                    <div className="hover:scale-105 transition-all cursor-pointer border-2 rounded-xl border-[#282631] py-[8px] px-[20px] w-fit">
                                        <img src={"https://i.ibb.co/XxLKW4D/Background-Silver.png"} alt="logo" className="h-[105px] w-[200px] object-cover" />
                                    </div>
                                </a>
                                <a href="https://www.mrbyt.ru/" target="_blank" className="mt-[25px] shadow-2xl">
                                    <div className="hover:scale-105 transition-all cursor-pointer border-2 rounded-xl border-[#282631] py-[8px] px-[20px] w-fit">
                                        <img src={"https://i.ibb.co/XxLKW4D/Background-Silver.png"} alt="logo" className="h-[105px] w-[200px] py-[30px] object-cover" />
                                    </div>
                                </a>
                                <a href="https://bayyinah.netlify.app/" target="_blank" className="mt-[25px] shadow-2xl">
                                    <div className="hover:scale-105 transition-all cursor-pointer border-2 rounded-xl border-[#282631] py-[8px] px-[20px] w-fit">
                                        <img src={"https://i.ibb.co/XxLKW4D/Background-Silver.png"} alt="logo" className="h-[105px] w-[200px] py-[40px] object-cover" />
                                    </div>
                                </a>
                            </div>
                        </div> */}
                    </div>
                    <div className="mt-[100px] lg:p-0 p-[15px]">
                        <div>
                            <p className="tracking-widest text-[#22C1ED]">{service[language.index]}</p>
                            <h2 className="text-4xl font-[700] mt-[10px]">{offer[language.index]} <i class="fa-solid rotate-45 ml-5 fa-star text-transparent font-extrabold bg-clip-text bg-gradient-to-r text-[28px] from-[#329fbd] to-[#22C1ED]"></i></h2>
                            <p className="text-[18px] mt-[8px] max-w-2xl">{offer2[language.index]}</p>
                        </div>
                        <div className="mt-[50px] flex justify-between items-center flex-wrap gap-[10px] lg:gap-[0px]">
                            <div className="border-2 shadow-2xl border-[#4A494E] hover:-translate-y-1 transition-all rounded-2xl py-[35px] px-[20px] w-fit">
                                <img src={"https://cdn-icons-png.flaticon.com/512/4808/4808458.png"} alt="logo" className="h-[100px] w-[100px] rounded-xl object-cover py-[10px] px-[10px] bg-[#ffffff]" />
                                <h1 className="text-xl text-white font-[700] mt-[20px]">{serviceData[0][0][language.index]}</h1>
                                <p className="max-w-[370px] h-[100px] text-[18px] mt-[10px]">{serviceData[0][1][language.index]}</p>
                                <p onClick={()=>document.getElementById('modal').showModal()} className="mt-[20px] border-2 border-[#4A494E] hover:text-black cursor-pointer rounded-lg hover:bg-white hover:border-0 transition-all flex justify-center items-center h-[60px] w-[60px]">
                                    <i class="fa-solid text-lg fa-chevron-right"></i>
                                </p>
                            </div>
                            <div className="border-2 shadow-2xl border-[#4A494E] hover:-translate-y-1 transition-all rounded-2xl py-[35px] px-[20px] w-fit">
                                <img src={'https://static-00.iconduck.com/assets.00/web-sites-icon-1024x1024-6fwdwx0p.png'} alt="logo" className="h-[100px] w-[100px] rounded-xl object-cover py-[10px] px-[10px] bg-[#ffffff]" />
                                <h1 className="text-xl text-white font-[700] mt-[20px]">{serviceData[1][0][language.index]}</h1>
                                <p className="max-w-[370px] h-[100px] text-[18px] mt-[10px]">{serviceData[1][1][language.index]}</p>
                                <p onClick={()=>document.getElementById('modal').showModal()} className="mt-[20px] border-2 border-[#4A494E] hover:text-black cursor-pointer rounded-lg hover:bg-white hover:border-0 transition-all flex justify-center items-center h-[60px] w-[60px]">
                                    <i class="fa-solid text-lg fa-chevron-right"></i>
                                </p>
                            </div>
                            <div className="border-2 shadow-2xl border-[#4A494E] hover:-translate-y-1 transition-all rounded-2xl py-[35px] px-[20px] w-fit">
                                <img src={"https://cdn-icons-png.flaticon.com/512/10358/10358574.png"} alt="logo" className="h-[100px] w-[100px] rounded-xl object-cover py-[10px] px-[10px] bg-[#ffffff]" />
                                <h1 className="text-xl text-white font-[700] mt-[20px]">{serviceData[2][0][language.index]}</h1>
                                <p className="max-w-[370px] h-[100px] text-[18px] mt-[10px]">{serviceData[2][1][language.index]}</p>
                                <p onClick={()=>document.getElementById('modal').showModal()} className="mt-[20px] border-2 border-[#4A494E] hover:text-black cursor-pointer rounded-lg hover:bg-white hover:border-0 transition-all flex justify-center items-center h-[60px] w-[60px]">
                                    <i class="fa-solid text-lg fa-chevron-right"></i>
                                </p>
                            </div>
                        </div>
                        <div className="mt-[30px] flex justify-between items-center flex-wrap gap-[10px] lg:gap-[0px]">
                            <div className="border-2 shadow-2xl border-[#4A494E] hover:-translate-y-1 transition-all rounded-2xl py-[35px] px-[20px] w-fit">
                                <img src={"https://shop.avisaro.com/images/Icons/2139343_engineering_gear_it_cogwheel_computer_icon.png"} alt="logo" className="h-[100px] w-[100px] rounded-xl object-cover py-[10px] px-[10px] bg-[#ffffff]" />
                                <h1 className="text-xl text-white font-[700] mt-[20px]">{serviceData[3][0][language.index]}</h1>
                                <p className="max-w-[370px] h-[100px] text-[18px] mt-[10px]">{serviceData[3][1][language.index]}</p>
                                <p onClick={()=>document.getElementById('modal').showModal()} className="mt-[20px] border-2 border-[#4A494E] hover:text-black cursor-pointer rounded-lg hover:bg-white hover:border-0 transition-all flex justify-center items-center h-[60px] w-[60px]">
                                    <i class="fa-solid text-lg fa-chevron-right"></i>
                                </p>
                            </div>
                            <div className="border-2 shadow-2xl border-[#4A494E] hover:-translate-y-1 transition-all rounded-2xl py-[35px] px-[20px] w-fit">
                                <img src={"https://miro.medium.com/v2/resize:fit:1400/1*hoD2dAXacj4nOoaycULNbQ.png"} alt="logo" className="h-[100px] w-[100px] rounded-xl object-cover py-[10px] px-[10px] bg-[#ffffff]" />
                                <h1 className="text-xl text-white font-[700] mt-[20px]">{serviceData[4][0][language.index]}</h1>
                                <p className="max-w-[370px] h-[100px] text-[18px] mt-[10px]">{serviceData[4][1][language.index]}</p>
                                <p onClick={()=>document.getElementById('modal').showModal()} className="mt-[20px] border-2 border-[#4A494E] hover:text-black cursor-pointer rounded-lg hover:bg-white hover:border-0 transition-all flex justify-center items-center h-[60px] w-[60px]">
                                    <i class="fa-solid text-lg fa-chevron-right"></i>
                                </p>
                            </div>
                            <div className="border-2 shadow-2xl border-[#4A494E] hover:-translate-y-1 transition-all rounded-2xl py-[35px] px-[20px] w-fit">
                                <img src={"https://ochats.io/wp-content/uploads/2022/07/whatsapp_bot_malaysia-removebg-preview.png"} alt="logo" className="h-[100px] w-[100px] rounded-xl object-cover py-[10px] px-[10px] bg-[#ffffff]" />
                                <h1 className="text-xl text-white font-[700] mt-[20px]">{serviceData[5][0][language.index]}</h1>
                                <p className="max-w-[370px] h-[100px] text-[18px] mt-[10px]">{serviceData[5][1][language.index]}</p>
                                <p onClick={()=>document.getElementById('modal').showModal()} className="mt-[20px] border-2 border-[#4A494E] hover:text-black cursor-pointer rounded-lg hover:bg-white hover:border-0 transition-all flex justify-center items-center h-[60px] w-[60px]">
                                    <i class="fa-solid text-lg fa-chevron-right"></i>
                                </p>
                            </div>
                        </div>

                        <p onClick={()=>document.getElementById('modal').showModal()} className="btn text-[#121212] mt-[15px] bg-[#22C1ED] hover:bg-[#329fbd]">{orderBtn[language.index]} <i class="fa-solid text-[#121212] fa-chevron-right"></i></p>

                        <div className="mt-[100px]">
                            <div>
                                <p className="tracking-widest text-[#22C1ED]">{projects[language.index]}</p>
                                <h2 className="text-4xl font-[700] mt-[10px]">{mainProjects[language.index]} <i class="fa-solid rotate-45 ml-5 fa-star text-transparent font-extrabold bg-clip-text bg-gradient-to-r text-[28px] from-[#329fbd] to-[#22C1ED]"></i></h2>
                                <p className="text-[18px] mt-[8px] max-w-2xl">{allProjects[language.index]} <Link to="/projects"><span className="underline">{allBtn[language.index]}</span></Link>.</p>
                            </div>
                            <div className="mt-[50px] flex justify-between items-center flex-wrap">
                                {
                                    loading
                                    &&
                                    <div>
                                        <p>{["Yuklanmoqda...", "Загрузка...", "Loading..."][language.index]}</p>
                                    </div>
                                }
                                {
                                    projectsData.filter(i => !i.isMain).map(item => (
                                        <a className="shadow-2xl" href={item.link} target="_blank">
                                            <div data-tip={item.title[language.name]} className="tooltip py-[10px] hover:-translate-y-1 transition-all rounded-2xl cursor-pointer w-fit">
                                                <img src={item.photo} alt="logo" className="h-[400px] w-[400px] rounded-2xl object-cover" />
                                            </div>
                                        </a>
                                    ))
                                }
                            </div>
                            <div className="mt-[35px]">
                                <Link to="/projects" className="btn btn-ghost border-[#22C1ED] hover:bg-[#22C1ED] hover:text-[#121212] btn-primary">{seeAll[language.index]} <i className="fa-solid fa-chevron-right"></i></Link>
                            </div>
                        </div>

                    </div>                    
                </Wrapper>
            </div>
        </div>
    )
}

export default Main