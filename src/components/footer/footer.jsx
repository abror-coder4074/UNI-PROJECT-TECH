import { Link } from "react-router-dom"
import logo from "../../assets/logo.png"
import Wrapper from "../../layout/wrapper"
import { useContext } from "react"
import { Context } from "../../context/context"

const NavbarLink = ({link, children}) => {
    return (
        <div>
            <Link className="hover:text-[#ffffff] text-[18px] font-[700] text-[#AFAEB8]" to={`${link}`}>{children}</Link>
        </div>
    )
}

const Footer = () => {

    const {language} = useContext(Context)

    const contactUs = [
        "Bog'lanish",
        "Свяжитесь с нами",
        "Contact us"
    ]

    const orderBtn = ["Buyurtma berish", "Заказать", "Order"]

    const links = ["Havolalar", "Ссылки", "Links"]

    const nav1 = ["Asosiy", "Главная", "Home"]
    const nav2 = ["Loyihalar", "Проекты", "Projects"]
    const nav3 = ["Biz haqimizda", "О нас", "About us"]

    const social = []

    return (
        <div className="mt-[50px] bg-base-300 px-[20px] lg:px-0 lg:mt-[150px] border-t-2 border-[#2b2b2b] py-[50px]">
            <Wrapper>
                <div className="flex items-start justify-between flex-col lg:flex-row gap-[15px] lg:gap-0">
                    <img src={logo} alt="logo" className="h-[85px] w-[120px] object-cover" />
                    <div>
                        <p className="text-lg ">{contactUs[language.index]}</p>
                        <div className="mt-[10px] flex flex-col gap-3">
                            <a className="hover:underline" target="_blank" href="https://t.me/uni_projects_tech">
                                t.me/@uni_projects_tech
                            </a>
                            <div className="hidden lg:flex w-full lg:w-fit justify-end">
                                <p onClick={()=>document.getElementById('modal').showModal()} className="btn text-[#121212] bg-[#22C1ED] hover:bg-[#329fbd]">{orderBtn[language.index]} <i class="fa-solid text-[#121212] fa-chevron-right"></i></p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <p className="text-lg">{links[language.index]}</p>
                        <div className="mt-[10px] flex items-start flex-col gap-1">
                            <NavbarLink link={"/"}>{nav1[language.index]}</NavbarLink>
                            <NavbarLink link={"/projects"}>{nav2[language.index]}</NavbarLink>
                            <NavbarLink link={"/about"}>{nav3[language.index]}</NavbarLink>
                        </div>
                    </div>
                    <div>
                        <p className="text-lg ">{social[language.index]}</p>
                        <div className="mt-[10px] flex justify-center items-center gap-3">
                            <a target="_blank" href="https://t.me/uni_projects_tech">
                                <img className="w-[28px]" src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/telegram-white-icon.png" alt="telegram" />
                            </a>
                            <a target="_blank" href="https://t.me/uni_projects_tech">
                                <i class="fa-solid text-white text-2xl fa-user"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </Wrapper>
        </div>
    )
}

export default Footer