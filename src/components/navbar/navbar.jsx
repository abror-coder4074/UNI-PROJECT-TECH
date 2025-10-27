import { Link } from "react-router-dom"
import Wrapper from "../../layout/wrapper"

import logo from "../../assets/logo.png"
import logo_black from "../../assets/logo_black.png"
import { useContext, useEffect, useState } from "react"
import { Context } from "../../context/context"
import { languages } from "../../data/languages"

const NavbarLink = ({ link, children }) => {
    return (
        <div onClick={() => document.getElementById("my-drawer-4").click()}>
            <Link className="text-[18px] font-[700] hover:opacity-80" to={`${link}`}>{children}</Link>
        </div>
    )
}

const Navbar = () => {

    const { language, setLanguage, theme, setTheme } = useContext(Context)

    const changeLanguage = (lang) => {
        setLanguage(lang)
        document.activeElement.blur()
        localStorage.setItem("lang", lang.name)
    }

    const nav1 = ["Asosiy", "Главная", "Home"]
    const nav2 = ["Loyihalar", "Проекты", "Projects"]
    const nav3 = ["Biz haqimizda", "О нас", "About us"]
    const nav4 = ["UPT Education", "UPT Образование", "UPT Education"]



    const orderBtn = ["Buyurtma berish", "Заказать", "Order"]


    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    useEffect(() => {
        document.querySelector('html').setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <div id="navbar">
            <Wrapper>
                <div className="flex justify-between items-center pt-0 lg:pt-[25px] flex-col lg:flex-row gap-[10px] lg:gap-0">
                    <Link to={"/"}>
                        <img src={theme == 'dark' ? logo : logo_black} alt="logo" className="w-[80px] lg:w-[150px] h-[100px] object-cover" />
                    </Link>
                    <div className="hidden items-center gap-[45px] lg:flex">
                        <NavbarLink link={"/"}>{nav1[language.index]}</NavbarLink>
                        <NavbarLink link={"/projects"}>{nav2[language.index]}</NavbarLink>
                        <NavbarLink link={"/about"}>{nav3[language.index]}</NavbarLink>
                        <NavbarLink link={"/uptedu"}>{nav4[language.index]}</NavbarLink>

                    </div>
                    <div className="drawer lg:hidden z-50 absolute w-full top-[10px] left-[0px] drawer-end">
                        <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
                        <div className="drawer-content absolute left-[10px] top-[10px]">
                            <label htmlFor="my-drawer-4" className="drawer-button btn btn-primary text-[#121212] bg-[#22C1ED] hover:bg-[#329fbd]"><i className="fa-solid fa-bars"></i></label>
                        </div>
                        <div className="drawer-side">
                            <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
                            <ul className="menu p-4 w-full min-h-full bg-base-200 text-base-content flex flex-col gap-[10px]">
                                <div className="w-full flex justify-start">
                                    <p onClick={() => document.getElementById("my-drawer-4").click()} className="drawer-button btn btn-ghost"><i className="fa-solid fa-xmark text-xl"></i></p>
                                </div>
                                <div className="flex flex-col items-center gap-[20px] mt-[25px]">
                                    <NavbarLink link={"/"}>{nav1[language.index]}</NavbarLink>
                                    <NavbarLink link={"/projects"}>{nav2[language.index]}</NavbarLink>
                                    <NavbarLink link={"/about"}>{nav3[language.index]}</NavbarLink>
                                    <NavbarLink link={"/uptedu"}>{nav4[language.index]}</NavbarLink>
                                    <div>
                                        <div className="dropdown dropdown-end">
                                            <div tabIndex={0} role="button" className="mt-[10px]">
                                                <img className="w-10 h-6 rounded-sm object-cover" src={language.img} alt={language.name} />
                                            </div>
                                            <ul tabIndex={0} className="dropdown-content menu bg-[#0a0a0a] rounded-box z-[1] mt-1 w-40 p-1 shadow">
                                                {
                                                    languages.map(i => (
                                                        <li onClick={() => changeLanguage(i)}><a>
                                                            <img className="w-8 h-5 rounded-sm object-cover" src={i.img} alt={i.name} />
                                                            <p className={`text-xs ${language.name == i.name && " underline"}`}>{i.title}</p>
                                                        </a></li>
                                                    ))
                                                }
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="flex w-full lg:w-fit justify-center">
                                        <p onClick={() => document.getElementById('modal').showModal()} className="btn text-[#121212] bg-[#22C1ED] hover:bg-[#329fbd]">{orderBtn[language.index]} <i class="fa-solid text-[#121212] fa-chevron-right"></i></p>
                                    </div>
                                </div>
                            </ul>
                        </div>
                    </div>
                    <div className="hidden lg:flex w-full lg:w-fit justify-end gap-3 items-center">

                        <div>
                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="mt-[8px]">
                                    <img className="w-10 h-6 rounded-sm object-cover" src={language.img} alt={language.name} />
                                </div>
                                <ul tabIndex={0} className="dropdown-content menu bg-[#161616] rounded-box z-[1] mt-1.5 w-40 p-1 shadow">
                                    {
                                        languages.map(i => (
                                            <li onClick={() => changeLanguage(i)}><a>
                                                <img className="w-8 h-5 rounded-sm object-cover" src={i.img} alt={i.name} />
                                                <p className={`text-xs ${language.name == i.name && " underline"}`}>{i.title}</p>
                                            </a></li>
                                        ))
                                    }
                                </ul>
                            </div>
                        </div>

                        <label className="swap swap-rotate mx-1">

                            <input onClick={toggleTheme} type="checkbox" className="theme-controller" value="dark" />

                            <svg className="swap-on fill-current w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" /></svg>

                            <svg className="swap-off fill-current w-8 h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" /></svg>

                        </label>

                        <p onClick={() => document.getElementById('modal').showModal()} className="btn text-[#121212] bg-[#22C1ED] hover:bg-[#329fbd]">{orderBtn[language.index]} <i class="fa-solid text-[#121212] fa-chevron-right"></i></p>

                    </div>
                </div>
            </Wrapper>
        </div>
    )
}

export default Navbar
