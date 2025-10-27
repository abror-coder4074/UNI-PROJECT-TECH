import Navbar from "./components/navbar/navbar"
import Footer from "./components/footer/footer"
import { Route, Routes } from "react-router-dom"
import Main from "./pages/main"
import Portfolio from "./pages/portfolio"
import About from "./pages/about"
import { useEffect, useState } from "react"
import axios from "axios"
import { Context } from "./context/context"
import { languages } from "./data/languages"
import UPTCourses from "./pages/uptedu"

const App = () => {

    const [name, setName] = useState()
    const [desc, setDesc] = useState()
    const [orderer, setOrderer] = useState()

    const [isError, setError] = useState(false)

    const onSend = async () => {
        if(name && desc && orderer) {
            const TOKEN = '6471135048:AAEnoJ2I8AIzPA9p12hS0JWTh42geLSd6GY'
            const CHAT_ID = '-1002010276010'
            const URL_API = 'https://api.telegram.org/bot' + TOKEN + '/sendMessage'

            let msg = `<b>Имя: ${name}</b>\n`
            msg += `<b>Проект: ${desc}</b>\n`
            msg += `<b>${orderer}</b>\n`
            
            document.getElementById('modal').close()

            await axios.post(URL_API, {
                chat_id: CHAT_ID,
                parse_mode: 'html',
                text: msg
            }, setName(''), setDesc(''), setOrderer(''))
            
        } else {
            setError(true)
            setTimeout(() => {
                setError(false)
            }, 2500)
        }
    }

    const [language, setLanguage] = useState(languages[0])

    useEffect(() => {
        if (localStorage.getItem("lang")) {
            const isHave = languages.filter(i => i.name == localStorage.getItem("lang"))[0]
            if (isHave) {
                setLanguage(isHave)
            } else {
                setLanguage(languages[0])
            }
        } else {
            setLanguage(languages[0])
        }
    }, [])

    const [theme, setTheme] = useState('dark');

    const order = ["BUYURTMA BERISH", "ЗАКАЗАТЬ", "ORDER"]

    const orderSub = ["Bizning adminlarimiz sizga tez orada bog'lanishadi", "Наши админы свяжутся с вами с течении 1-2 часа", "Our admins will contact you within 1-2 hours"]

    const orderError = ["Barcha ma'lumotlarni kiriting!", "Введите все данные!", "Fill all inputs!"]

    const send = ["Yuborish", "Отправить", "Send"]

    const namePlaceholder = ["Ism", "Имя", "Firstname"]

    const aboutPlaceholder = ["Loyihangiz haqida qisqacha...", "Коротко о вашем проекте...", "Shortly about your project..."]

    const contactPlaceholder = ["Bog'lanish uchun...", "Контакты", "Contacts"]

    return (
        <div className="w-full app min-h-screen">

            <Context.Provider value={{
                language, setLanguage, theme, setTheme
            }}>
                <>
                    <Navbar/>

                    <Routes>
                        <Route path="/" element={<Main/>} />
                        <Route path="/projects" element={<Portfolio/>} />
                        <Route path="/about" element={<About/>} />
                        <Route path="/uptedu" element={<UPTCourses/>} />
                     </Routes>

                    <Footer/>

                    <dialog id="modal" className="px-[15px] modal">
                        <div className="modal-box w-fit bg-[#1D232A]">
                            <h3 className="font-bold text-lg">{order[language.index]}</h3>
                            <p className="pb-4">{orderSub[language.index]}</p>
                            {isError && <p className="mb-4 text-red-500 text-xl font-bold">{orderError[language.index]}</p>}
                            <input value={name} onChange={e => setName(e.target.value)} type="text" placeholder={namePlaceholder[language.index]} className="input bg-transparent w-full input-bordered" />
                            <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder={aboutPlaceholder[language.index]} className="pt-2 mt-[12px] input bg-transparent input-bordered h-[70px] w-full" name="" id="" cols="30" rows="10"></textarea>
                            <input value={orderer} onChange={e => setOrderer(e.target.value)} type="text" placeholder={contactPlaceholder[language.index]} className="mt-[6px] input bg-transparent w-full input-bordered" />

                            <div className="flex w-full mt-[20px] justify-end">
                                <p onClick={onSend} className="btn text-[#121212] bg-[#22C1ED] hover:bg-[#329fbd]">{send[language.index]} <i class="fa-solid text-[#121212] fa-chevron-right"></i></p>
                            </div>
                        </div>
                        <form method="dialog" className="modal-backdrop">
                            <button>close</button>
                        </form>
                    </dialog>
                </>
            </Context.Provider>

        </div>
    )
}

export default App