import React from 'react';

const Footer = () => {
    return (
        <footer>
            <div className="footer-top">
                <div>
                    <img src="/images/accessories-adda-logo.png" alt="Accessories Adda" className="footer-logo" />
                    <div className="footer-desc">Your one-stop destination for premium mobile accessories. Genuine products, unbeatable prices, delivered across India.</div>
                    <div className="footer-socials">
                        <div className="f-social">𝕏</div>
                        <div className="f-social">in</div>
                        <div className="f-social">▶</div>
                        <div className="f-social">📸</div>
                    </div>
                </div>
                <div>
                    <div className="footer-col-title">Shop</div>
                    <ul className="footer-links">
                        <li><a href="#">Phone Cases</a></li>
                        <li><a href="#">Earphones & Headsets</a></li>
                        <li><a href="#">Chargers & Cables</a></li>
                        <li><a href="#">Power Banks</a></li>
                        <li><a href="#">Screen Guards</a></li>
                        <li><a href="#">All Products</a></li>
                    </ul>
                </div>
                <div>
                    <div className="footer-col-title">Company</div>
                    <ul className="footer-links">
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Press</a></li>
                        <li><a href="#">Brand Partnerships</a></li>
                    </ul>
                </div>
                <div>
                    <div className="footer-col-title">Support</div>
                    <ul className="footer-links">
                        <li><a href="#">Track My Order</a></li>
                        <li><a href="#">Returns & Refunds</a></li>
                        <li><a href="#">Warranty</a></li>
                        <li><a href="#">FAQs</a></li>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="footer-copy">© 2025 AccessoriesAdda.in · Made with ❤️ in India</div>
                <div className="footer-pay">
                    <span className="pay-chip">UPI</span>
                    <span className="pay-chip">VISA</span>
                    <span className="pay-chip">MC</span>
                    <span className="pay-chip">RUPAY</span>
                    <span className="pay-chip">COD</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
