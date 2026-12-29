import { FiMapPin, FiMail, FiGithub } from 'react-icons/fi'
import { SiHuggingface } from 'react-icons/si'
import './Sidebar.css'

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="profile-image">
                <img
                    className="profile-image"
                    src="/profile.jpg"
                    alt="최원빈 프로필 사진"
                />
            </div>

            <h2>최원빈 (Wonbin Choi)</h2>

            <p className="profile-job">
                AI Engineer
            </p>

            <div className="profile-links">

                <div className="profile-item">
                    <FiMapPin />
                    <span>Gwangju, South Korea</span>
                </div>

                <a
                    className="profile-item"
                    href="mailto:onebeans@naver.com"
                >
                    <FiMail />
                    <span>onebeans@naver.com</span>
                </a>

                <a
                    className="profile-item"
                    href="https://github.com/onebeans49"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FiGithub />
                    <span>GitHub</span>
                </a>

                <a
                    className="profile-item"
                    href="https://huggingface.co/onebeans"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <SiHuggingface />
                    <span>Hugging Face</span>
                </a>

            </div>

        </aside>
    )
}

export default Sidebar