import Wrapper from "../layout/wrapper"
import logo from "../assets/logo.png"
import logo_black from "../assets/logo_black.png"
import { useContext, useEffect, useState } from "react"
import { Context } from "../context/context"
import axios from "axios"
import { api_key } from "../content/env"

const Avatar = ({name, job, ava}) => {
    return (
        <div className="flex items-center flex-col">
            <img className="w-[250px] h-[250px] object-cover rounded-full" src={ava} alt="img" />
            <h1 className="mt-2 text-[24px] text-white font-bold">{name}</h1>
            <p className="text-[18px]">{job}</p>
        </div>
    )
}


const About = () => {

    const {language, theme, setTheme} = useContext(Context)

    const title = [
        "Biz haqimizda",
        "О нас",
        "About us"
    ]

    const desc1 = [
        "Uni Projects Tech - 6 yildan ortiq tajribaga ega bo'lgan dasturlash bo'yicha mutaxassislarning jamoasi. Biz g'oyalarimizni raqamli dunyoga olib keladigan noodatiy, o'ylangan va zamonaviy dasturlarni yaratishga e'tibor qaratamiz.",
        "Команда Uni Project Tech - творческое объединение профессионалов в сфере разработки с более чем 6 летным опытом. Мы специализируемся на создании уникальных, функциональных и стильных программ, способных воплотить ваши идеи в цифровой мир.",
        "The Uni Project Tech team is a creative association of development professionals with more than 6 years of experience. We specialize in creating unique, functional and stylish programs that can bring your ideas to the digital world."
    ]

    const desc2 = [
        "Loyihangiz haqiqiy san'at asariga aylanishini xohlaysizmi? UPT bilan bog'laning - biz sizning g'oyalaringizni hayotga tatbiq etishga tayyormiz, dasturingizni nafaqat funktsional, balki chinakam sehrli bo'ladi!",
        "Хотите, чтобы ваш проект стал настоящим произведением искусства? Обратитесь к UPT - мы готовы воплотить ваши идеи в жизнь, делая вашу программу не просто функциональным, но и по-настоящему волшебным!",
        "Do you want your project to become a real work of art? Contact UPT - we are ready to bring your ideas to life, making your program not just functional, but truly magical!"
    ]

    const orderTitle = [
        "Batafsil ma'lumot olish uchun buyurtma bering.",
        "Закажите чтобы узнать подробнее.",
        "Order to find out more."
    ]

    const orderBtn = ["Buyurtma berish", "Заказать", "Order"]

    const ourTeamTitle = ["Bizning jamoa", "Наша команда", "Our team"]

    const [members, setMembers] = useState([])

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get(`${api_key}api/v1/about/`).then(res => {
            setMembers(res.data)    
            setLoading(false)        
        })
    }, [])

    return (
        <div>
            <div className="w-full min-h-[550px]">
                <Wrapper>
                    <div className="w-full">
                        <div className="mt-[30px] flex justify-center">
                            <img src={theme == 'dark' ? logo : logo_black} alt="logo" className="lg:h-[200px] h-[50px] mt-[35px] object-cover lg:w-[280px]" />
                        </div>
                        <div className="mt-[35px] px-[15px]">
                            <h1 className="my-3 text-[32px] font-bold">{title[language.index]}</h1>
                            <p className="text-lg max-w-4xl">
                                {desc1[language.index]}
                                <br /><br />
                                {desc2[language.index]}

                                <br /><br />

                                {orderTitle[language.index]}

                                <div className="flex w-full lg:w-fit mt-[8px] justify-end">
                                    <p onClick={()=>document.getElementById('modal').showModal()} className="btn text-[#121212] bg-[#22C1ED] hover:bg-[#329fbd]">{orderBtn[language.index]} <i class="fa-solid text-[#121212] fa-chevron-right"></i></p>
                                </div>
                            </p>
                        </div>
                        <div className="mt-[35px]">
                            <h1 className="my-3 text-[32px] font-bold pl-[15px]">{ourTeamTitle[language.index]}</h1>
                            <div className="mt-[50px] flex justify-center gap-[50px] flex-wrap">

                                {
                                    loading
                                    &&
                                    <div>
                                        <p>{["Yuklanmoqda...", "Загрузка...", "Loading..."][language.index]}</p>
                                    </div>
                                }

                                {
                                    members.map(i => (
                                        <Avatar
                                            name={i.fullname[language.name]}
                                            job={i.position[language.name]}
                                            ava={i.photo}
                                        />
                                    ))
                                }

                            </div>
                        </div>
                    </div>
                </Wrapper>
            </div>
        </div>
    )
}

export default About
