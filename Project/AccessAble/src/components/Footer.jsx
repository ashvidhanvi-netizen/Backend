import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo size={34} showTagline />
          <p className="footer__desc">
            A frontend-only accessibility discovery platform designed to help people explore
            places, review facilities, and check confirmation status before travelling.
          </p>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>Explore</h4>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/explore">All Places</Link>
            <Link to="/explore?city=Chennai&category=hotels">Chennai Hotels</Link>
            <Link to="/explore?city=Bangalore&category=restaurants">Bangalore Restaurants</Link>
            <Link to="/explore?category=hospitals">Hospitals</Link>
            <Link to="/explore?category=railway-stations">Railway Stations</Link>
            <Link to="/explore?category=airports">Airports</Link>
          </div>
          <div className="footer__col">
            <h4>Account</h4>
            <Link to="/saved">Saved Places</Link>
            <Link to="/profile">Profile &amp; Preferences</Link>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span className="footer__demo-note">
            <Info size={14} aria-hidden="true" />
            Demonstration platform using local browser storage and sample data — not officially
            verified accessibility records.
          </span>
          <span className="footer__copy">© {new Date().getFullYear()} AccessAble</span>
        </div>
      </div>
    </footer>
  );
}
