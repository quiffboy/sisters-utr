import { FaHeart } from "react-icons/fa6";
import ScrollToTopButton from "./scrolltotop"
import packageInfo from "../../package.json";
import { IoIosChatbubbles } from "react-icons/io";

export const Footer = () => {
    const currentYear = new Date().getFullYear();;
    return (
        <footer className="pb-3 pt-4" data-bs-theme="dark">
            <ScrollToTopButton />
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-6">
                        <p className="mb-1">Scrapbook scans kindly provided by forum member <strong>Kutan</strong></p>
                        <p className="mb-1">
                            Made with <FaHeart className=" mb-1" /> by{' '}
                            <a href="https://quiff.report" className="text-decoration-none">
                                Quiff
                            </a>
                            {' '}and{' '}
                            <a href="https://husek.me" className="text-decoration-none">
                                Husek
                            </a>
                        </p>
                        <p>&copy; <a href="https://myheartland.co.uk" className="text-decoration-none">Heartland Forum</a> {currentYear}</p>
                        <p className="text-secondary small">Build v{packageInfo?.version || '1.0.0'}</p>
                    </div>
                    <div className="col text-md-end">
                        <a href="https://myheartland.co.uk" className="text-decoration-none">
                            <IoIosChatbubbles className="mb-1 me-1" />Join the discussion on Heartland Forum
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}