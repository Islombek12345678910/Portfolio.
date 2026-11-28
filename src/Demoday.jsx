import React from 'react'
import { Outlet } from 'react-router-dom'
import { FaReact } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import './Demoday.css'
import { Html5 } from "@dev.icons/react/mono";
import { Css3 } from "@dev.icons/react";
import { NetlifyIcon } from "@dev.icons/react";
import { Bootstrap } from "@dev.icons/react";
import { Javascript } from "@dev.icons/react";
import { _React } from "@dev.icons/react";
import { GithubIcon } from "@dev.icons/react";

const Demoday = () => {
  return (
    <div>
        <header>
            <nav>
                <div className='siu'>
                <FaReact />
                <h3>ISLOMBEK.<span style={{color: "#2ecc71"}}>Port</span></h3>
                </div>
                <ul>
                  <li>Bosh sahifa</li>
                  <li>Men haqimda</li>
                  <li>Loyihalar</li>
                  <FaGithub />
                </ul>
            </nav>
        </header>

        <main>
            
            <div className="vovo5">
              <div className="vovo">
            <h2 className="title">Men haqimda</h2>
            <p style={{fontSize: "20px"}}>Salom! Men Islombek, Toshkent shahridan. Hozir ona tili va adabiyot yo'nalishida o'qiyapman. So'z, til va adabiyot bilan ishlash menga fikrni aniq va chiroyli ifodalashni o'rgatdi.

Shu bilan bir qatorda veb-dasturlashni mustaqil o'rganyapman. Junior IT Academy'da HTML, CSS, Bootstrap va JavaScript bilan ishlayman va bilimimni amaliyotda mustahkamlash uchun o'z loyihalarimni yarataman, jumladan Netflix uslubidagi Uzflix saytini.

Menimcha, til o'rganish va dasturlash o'rtasida o'xshashlik bor: ikkalasida ham qoida, mantiq va sabr kerak. Shu sababli yangi narsalarni o'rganishni yoqtiraman va har bir loyihada oldingisidan yaxshiroq natijaga intilaman.

Hamkorlik yoki savollar bo'lsa, men bilan bog'laning. <span style={{color: "#2ecc71"}}>Github</span>: islombek12345678910</p>
          </div>
          <div className="vovo1">
            <h2 className="title">Asbob - uskunalar</h2>
            <div className="vovo2"><Html5 size={70} /></div>
            <div className="vovo2"><Css3 size={70} /></div>
            <div className="vovo2"><GithubIcon size={70} /></div>
            <div className="vovo2"><Bootstrap size={70} /></div>
            <div className="vovo2"><Javascript size={70} /></div>
            <div className="vovo2"><_React size={70} /></div>
          </div>
            </div>
            
          <div className="vovo4">
            <h2 className="title">Men nimalar qila olaman</h2>

            <div className="vovo6">
              <Bootstrap size={70} />
              <p>Bootstrap orqali turli xil saytlarni tezlik bilan yasay olish.</p>
            </div>
            <div className="vovo6">
              <_React size={70} />
              <p>React orqali professional web-sahifalar yarata olish.</p>
            </div>
            <div className="vovo6">
              <Javascript size={70} />
              <p>Javascript orqali zamonaviy web-sahifalarni qiynalmay yarata olish.</p>
            </div>
            <div className="vovo6">
              <Css3 size={70} />
              <p>Css orqali web-sahifaga stil berib o'zgacha ruh bag'ishlash.</p>
            </div>
            <div className="vovo6">
              <GithubIcon size={70} />
              <p>Github yordamida o'zim yaratgan loyihalarni deploy qilish.</p>
            </div>
            <div className="vovo6">
              <NetlifyIcon size={70} />
              <p>Netlify yordamida o'zim yaratgan web-sahifalarni brauzerga deploy qilish.</p>
            </div>
          </div>

        </main>
        </div>
  );
};

export default Demoday;