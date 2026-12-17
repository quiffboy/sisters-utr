import heartlandLogo from '../assets/hl-logo.svg'
import { FaBluesky, FaGlobe, FaXTwitter, FaBook, FaPaypal } from 'react-icons/fa6'
import { IoStarOutline } from 'react-icons/io5'

export function Header() {
    return (
        <header data-bs-theme="dark">
            <div className="navbar navbar-dark navbar-fade">
                <div className="container pb-2">
                    <div>
                        <span
                            role="img"
                            aria-label="Heartland Logo"
                            className="d-inline-block align-middle me-2 my-1"
                            style={{
                                width: 36,
                                height: 36,
                                backgroundColor: 'currentColor',
                                mask: `url("${heartlandLogo}") center / contain no-repeat`,
                                WebkitMask: `url("${heartlandLogo}") center / contain no-repeat`,
                            }}
                        />
                        <span className="heading text-uppercase ls-1 d-none">utr.myheartland.co.uk</span>
                    </div>
                    <div className='my-3'>
                        <a href="https://myheartland.co.uk" className="me-3 text-white text-decoration-none" title='Heartland Forum'>
                            <FaGlobe className='mb-1' /> <span className='d-none d-md-inline small'>Heartland Forum</span>
                        </a>
                        <a href="https://sisterswiki.org" className="ms-3 me-3 text-white text-decoration-none" title='Sisters Wiki'>
                            <IoStarOutline className='mb-1' /> <span className='d-none d-md-inline small'>SistersWiki</span>
                        </a>
                        <a href="https://scrapbook.myheartland.co.uk" className="ms-3 me-3 text-white text-decoration-none" title='Sisters Scrapbook 1982 - 1985'>
                            <FaBook className='mb-1' /> <span className='d-none d-md-inline small'>Scrapbook 1982 - 1985</span>
                        </a>
                        <a href="https://x.com/heartlandforum" className="ms-3 me-3 text-white" title='Follow us on X/Twitter'>
                            <FaXTwitter className='mb-1' />
                        </a>
                        <a href="https://bsky.app/profile/heartlandforum.bsky.social" className="ms-3 me-3 text-white" title='Follow us on Bluesky'>
                            <FaBluesky className='mb-1' />
                        </a>
                        <a href="https://www.paypal.com/donate/?hosted_button_id=XA3HTJFWBN4WY" className="ms-3 me-2 text-white" title='Support us on PayPal'>
                            <FaPaypal className='mb-1' />
                        </a>
                    </div>
                </div>
            </div>
        </header>
    )
}