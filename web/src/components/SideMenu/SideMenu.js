import React from "react";
import './SideMenu.css';

// O componente SideMenu renderiza o menu lateral esquerdo (sidebar) contendo opções adicionais do site.
export const SideMenu = () => {
    return (
        <aside className="sidemenu">
            {/* Seção superior do menu */}
            <div className="sidemenu-top">
                <div className="sidemenu-button">
                    <span>📝</span>
                    Novo chat
                </div>
                <div className="sidemenu-button">
                    <span>🔍</span>
                    Buscar em chats
                </div>
                
                {/* Divisória sutil */}
                <div className="divider"></div>

                <div className="sidemenu-button active">
                    <span>🖼️</span>
                    Imagens
                </div>
                <div className="sidemenu-button">
                    <span>🎛️</span>
                    Aplicativos
                </div>
                <div className="sidemenu-button">
                    <span>⚙️</span>
                    Codex
                </div>

                <div className="divider"></div>
                <div className="section-title">GPTs</div>

                <div className="sidemenu-button">
                    <span>📸</span>
                    Design Social Media Posts
                </div>
                <div className="sidemenu-button">
                    <span>🎠</span>
                    Gerador de Carrossel
                </div>
                <div className="sidemenu-button">
                    <span>📦</span>
                    Explorar GPTs
                </div>

                <div className="divider"></div>
                <div className="section-title">Projetos</div>

                <div className="sidemenu-button">
                    <span>📁</span>
                    Novo projeto
                </div>
            </div>

            {/* Seção inferior do menu (Perfil) */}
            <div className="sidemenu-bottom">
                <div className="sidemenu-button profile">
                    <span className="profile-icon">RM</span>
                    Robson Miranda
                </div>
            </div>
        </aside>
    )
}