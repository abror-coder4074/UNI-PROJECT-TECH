import Wrapper from "../layout/wrapper"

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/pagination';
import 'swiper/css';

import { Pagination } from 'swiper/modules';
import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { api_key } from "../content/env";
import { Context } from "../context/context";


const Portfolio = () => {

    const {language} = useContext(Context)

    const [feedbacks, setFeedbacks] = useState([])
    const [projects, setProjects] = useState([])

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get(`${api_key}api/v1/projects/`).then(res => {
            setFeedbacks(res.data.feedback)
            setProjects(res.data.projects)
            setLoading(false)
        })
    }, [])

    const projectsTitle = ["Loyihalar", "Проекты", "Projects"]

    const projectSub = ["BUYURTMAGA BAJARILINGAN ISHLARIMIZ", "ВСЕ НАШИ РАБОТЫ НА ЗАКАЗ", "ALL OUR WORK IS TO ORDER"]

    const projectsDesc = ["Bu yerda siz bizning ishlarimizni ko'rishingiz mumkin.", "Здесь вы можете посмотреть наши работы.", "Here you can see our work."]


    const review = ["SHARHLAR", "ОТЗЫВЫ", "FEEDBACKS"]
    const reviewSub = ["MIJOZLAR SHARHLARI", "ОТЗЫВЫ ЗАКАЗЧИКОВ", "CUSTOMER REVIEWS"]
    const reviewDesc = ["Mijozlarimiz biz haqimizda nima deyishlari.", "Посмотрите что говорят о нас наши заказчики.", "See what our customers say about us."]

    return (
        <div>
            <div className="w-full">
                <Wrapper>
                    <div className="w-full">
                        <div className="mt-[85px] px-[15px]">
                            <div>
                                <p className="tracking-widest uppercase text-[#22C1ED]">{projectsTitle[language.index]}</p>
                                <h2 className="text-4xl font-[900] mt-[10px]">{projectSub[language.index]} <i class="fa-solid rotate-45 ml-5 fa-star text-transparent font-extrabold bg-clip-text bg-gradient-to-r text-[28px] from-[#329fbd] to-[#22C1ED]"></i></h2>
                                <p className="text-[18px] mt-[8px] max-w-2xl">{projectsDesc[language.index]}</p>
                            </div>
                        </div>
                        <div className="mt-[40px]">
                            <div className="flex flex-col lg:flex-row px-[10px] gap-[20px]">

                                {
                                    loading
                                    &&
                                    <div>
                                        <p>{["Yuklanmoqda...", "Загрузка...", "Loading..."][language.index]}</p>
                                    </div>
                                }

                                {projects[0]?.title && <a target="_blank" href={projects[0].link}>
                                    <div className="relative">
                                        <img className="w-[600px] h-[600px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[0].photo} alt="image" />
                                        <div className="absolute left-[35px] top-[26px]">
                                            <h1 className="text-white text-[32px] font-[900]">{projects[0].title[language.name]}</h1>
                                            <h1 className="text-[18px] font-[400] mt-[2px]">{projects[0].category.title[language.name]}</h1>
                                        </div>
                                    </div>
                                </a>}

                                <div className="flex lg:flex-col items-start gap-[20px]">

                                    {projects[1]?.title && <a target="_blank" href={projects[1].link}>
                                        <div className="relative">
                                            <img className="w-[300px] h-[300px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[1].photo} alt="image" />
                                            <div className="absolute left-[15px] top-[20px]">
                                                <h1 className="text-white text-[24px] font-[900]">{projects[1].title[language.name]}</h1>
                                                <h1 className="font-[400] mt-[2px]">{projects[1].category.title[language.name]}</h1>
                                            </div>
                                        </div>
                                    </a>}

                                    {projects[2]?.title && <a target="_blank" href={projects[2].link}>
                                        <div className="relative">
                                            <img className="w-[300px] h-[300px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[2].photo} alt="image" />
                                            <div className="absolute left-[15px] top-[20px]">
                                                <h1 className="text-white text-[24px] font-[900]">{projects[2].title[language.name]}</h1>
                                                <h1 className="font-[400] mt-[2px]">{projects[2].category.title[language.name]}</h1>
                                            </div>
                                        </div>
                                    </a>}

                                </div>
                                <div className="flex lg:flex-col items-start gap-[20px]">

                                    {projects[3]?.title && <a target="_blank" href={projects[3].link}>
                                        <div className="relative">
                                            <img className="w-[300px] h-[300px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[3].photo} alt="image" />
                                            <div className="absolute left-[15px] top-[20px]">
                                                <h1 className="text-white text-[24px] font-[900]">{projects[3].title[language.name]}</h1>
                                                <h1 className="font-[400] mt-[2px]">{projects[3].category.title[language.name]}</h1>
                                            </div>
                                        </div>
                                    </a>}

                                    {projects[4]?.title && <a target="_blank" href={projects[4].link}>
                                        <div className="relative">
                                            <img className="w-[300px] h-[300px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[4].photo} alt="image" />
                                            <div className="absolute left-[15px] top-[20px]">
                                                <h1 className="text-white text-[24px] font-[900]">{projects[4].title[language.name]}</h1>
                                                <h1 className="font-[400] mt-[2px]">{projects[4].category.title[language.name]}</h1>
                                            </div>
                                        </div>
                                    </a>}

                                </div>
                            </div>

                            <div className="flex flex-col lg:flex-row px-[10px] gap-[20px] mt-[35px]">
                                <div className="flex lg:flex-col items-start gap-[20px]">

                                    {projects[5]?.title && <a target="_blank" href={projects[5].link}>
                                        <div className="relative">
                                            <img className="w-[300px] h-[300px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[5].photo} alt="image" />
                                            <div className="absolute left-[15px] top-[20px]">
                                                <h1 className="text-white text-[24px] font-[900]">{projects[5].title[language.name]}</h1>
                                                <h1 className="font-[400] mt-[2px]">{projects[5].category.title[language.name]}</h1>
                                            </div>
                                        </div>
                                    </a>}

                                    {projects[6]?.title && <a target="_blank" href={projects[6].link}>
                                        <div className="relative">
                                            <img className="w-[300px] h-[300px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[6].photo} alt="image" />
                                            <div className="absolute left-[15px] top-[20px]">
                                                <h1 className="text-white text-[24px] font-[900]">{projects[6].title[language.name]}</h1>
                                                <h1 className="font-[400] mt-[2px]">{projects[6].category.title[language.name]}</h1>
                                            </div>
                                        </div>
                                    </a>}

                                </div>
                                <div className="flex lg:flex-col items-start gap-[20px]">

                                    {projects[7]?.title && <a target="_blank" href={projects[7].link}>
                                        <div className="relative">
                                            <img className="w-[300px] h-[300px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[7].photo} alt="image" />
                                            <div className="absolute left-[15px] top-[20px]">
                                                <h1 className="text-white text-[24px] font-[900]">{projects[7].title[language.name]}</h1>
                                                <h1 className="font-[400] mt-[2px]">{projects[7].category.title[language.name]}</h1>
                                            </div>
                                        </div>
                                    </a>}

                                    {projects[8]?.title && <a target="_blank" href={projects[8].link}>
                                        <div className="relative">
                                            <img className="w-[300px] h-[300px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[8].photo} alt="image" />
                                            <div className="absolute left-[15px] top-[20px]">
                                                <h1 className="text-white text-[24px] font-[900]">{projects[8].title[language.name]}</h1>
                                                <h1 className="font-[400] mt-[2px]">{projects[8].category.title[language.name]}</h1>
                                            </div>
                                        </div>
                                    </a>}

                                </div>

                                {projects[9]?.title && <a target="_blank" href={projects[9].link}>
                                    <div className="relative">
                                        <img className="w-[600px] h-[600px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={projects[9].photo} alt="image" />
                                        <div className="absolute left-[35px] top-[26px]">
                                            <h1 className="text-white text-[32px] font-[900]">{projects[9].title[language.name]}</h1>
                                            <h1 className="text-[18px] font-[400] mt-[2px]">{projects[9].category.title[language.name]}</h1>
                                        </div>
                                    </div>
                                </a>}

                            </div>

                            <div className="flex lg:flex-col items-start gap-[20px]">
                                {projects.slice(10).map(i => (<a target="_blank" href={i.link}>
                                    <div className="relative">
                                        <img className="w-[300px] h-[300px] opacity-60 hover:opacity-100 rounded-2xl hover:scale-[1.05] transition-all duration-500 object-cover" src={i.photo} alt="image" />
                                        <div className="absolute left-[15px] top-[20px]">
                                            <h1 className="text-white text-[24px] font-[900]">{i.title[language.name]}</h1>
                                            <h1 className="font-[400] mt-[2px]">{i.category.title[language.name]}</h1>
                                        </div>
                                    </div>
                                </a>))}
                            </div>

                        </div>

                        <div className="mt-[150px] px-[15px]">
                            <div className="mt-[20px]">
                                <div>
                                    <div>
                                        <p className="tracking-widest text-[#22C1ED]">{review[language.index]}</p>
                                        <h2 className="text-4xl font-[700] mt-[10px]">{reviewSub[language.index]} <i class="fa-solid rotate-45 ml-5 fa-star text-transparent font-extrabold bg-clip-text bg-gradient-to-r text-[28px] from-[#329fbd] to-[#22C1ED]"></i></h2>
                                        <p className="text-[18px] mt-[8px] max-w-2xl">{reviewDesc[language.index]}</p>
                                    </div>
                                </div>
                                <div className="mt-[60px]">

                                    <Swiper
                                        pagination={true} modules={[Pagination]}
                                        style={{
                                            "--swiper-pagination-color": "#85858584",
                                            "--swiper-pagination-bullet-inactive-color": "#cacaca37",
                                            "--swiper-pagination-bullet-inactive-opacity": "1",
                                            "--swiper-pagination-bullet-size": "16px",
                                            "--swiper-pagination-bullet-horizontal-gap": "6px"
                                        }}
                                    >

                                        {
                                            feedbacks.map(i => (
                                                <SwiperSlide>
                                                    <div className="w-full flex justify-center">
                                                        <div className="border-2 shadow-2xl border-[#4A494E] transition-all duration-500 rounded-2xl py-[65px] px-[10px] lg:px-[50px] w-fit">
                                                            <p className="lg:max-w-2xl lg:text-lg text-center">
                                                                {i.text[language.name]}
                                                            </p>
                                                            <div className="mt-[35px] flex justify-center flex-col items-center">
                                                                <p className="font-[700] text-lg mt-[10px]">{i.author[language.name]}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </SwiperSlide>
                                            ))
                                        }
                                    
                                    </Swiper>
                                </div>
                            </div>
                        </div>
                    </div>
                </Wrapper>
            </div>
        </div>
    )
}

export default Portfolio