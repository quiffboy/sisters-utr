import heartlandLogo from '../assets/hl-logo.svg'
import { FaBluesky, FaGlobe, FaXTwitter } from 'react-icons/fa6'
import { IoStarOutline } from 'react-icons/io5'
//import { ModePicker } from './mode-picker'

export function Header() {
    return (
        <header data-bs-theme="dark">
            <div className="navbar navbar-dark">
                <div className="container border-bottom border-subtle pb-2">
                    <div>
                        <img src={heartlandLogo} alt="Heartland Logo" width="36" height="36" className="me-2 my-1" />
                        <span className="heading text-uppercase ls-1 d-none">scrapbook.myheartland.co.uk</span>
                    </div>
                    <div className='my-3'>
                        <a href="https://myheartland.co.uk" className="me-3 text-white" title='Heartland Forum'>
                            <FaGlobe />
                        </a>
                        <a href="https://sisterswiki.org" className="ms-3 me-3 text-white" title='Sisters Wiki'>
                            <IoStarOutline />
                        </a>
                        <a href="https://x.com/heartlandforum" className="ms-3 me-3 text-white" title='Follow us on X/Twitter'>
                            <FaXTwitter />
                        </a>
                        <a href="https://bsky.app/profile/heartlandforum.bsky.social" className="ms-3 me-2 text-white" title='Follow us on Bluesky'>
                            <FaBluesky />
                        </a>
                    </div>
                </div>
            </div>
        </header>
    )
}