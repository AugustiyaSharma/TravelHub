import React, { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { sikkimPackages, bhutanPackages, darjeelingPackages,meghalayaPackages,arunachalPackages, gangtokPackages } from "../data/tourpackages";
import { mergeDestinations } from "../data/destinationStore";
import { destinations as staticDestinations } from "../data/destinations";
import { mergePackages } from "../data/packageStore";
import PackageCard from "./PackageCard";
import { destinations } from "../data/destinations";
import Footer from "./Footer";
import Navbar from "./Navbar";
import "../DestinationPackage.css";

const DestinationPage = () => {
  const { slug } = useParams();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [slug]);

  const [activeTab, setActiveTab] = useState(0);

  // Refs for in-page sections to enable smooth scroll
  const packagesRef = useRef(null);
  const aboutRef = useRef(null);
  const placesRef = useRef(null);
  const lakesRef = useRef(null);
  const monasteriesRef = useRef(null);
  const offbeatRef = useRef(null);
  const guideRef = useRef(null);

  const indexToTab = useMemo(() => (
    {
      0: "packages",
      1: "about",
      2: "places",
      3: "lakes",
      4: "monasteries",
      5: "offbeat",
      6: "guide",
    }
  ), []);

  // Map query param ?tab= OR hash (#lakes, #monasteries, #highlights, etc.) to the correct tab index
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tabFromQuery = (searchParams.get("tab") || "").toLowerCase();
    // Prefer hash when present; fallback to query param; default to packages
    const hash = (location.hash || "").replace('#', '').toLowerCase();
    const key = hash || tabFromQuery;
    const tabMap = {
      packages: 0,
      about: 1,
      places: 2,
      highlights: 2, // alias used by navbar
      lakes: 3,
      monasteries: 4,
      offbeat: 5,
      guide: 6,
    };

    if (key in tabMap) {
      setActiveTab(tabMap[key]);
    } else {
      setActiveTab(0);
    }
  }, [slug, location.search, location.hash]);

  // Keep URL in sync when user switches tabs locally
  const handleTabChange = (idx) => {
    setActiveTab(idx);
    const tabKey = indexToTab[idx] || "packages";
    const anchorsMap = {
      0: 'packages',
      1: 'about',
      2: 'highlights',
      3: 'lakes',
      4: 'monasteries',
      5: 'offbeat',
      6: 'guide',
    };
    const hash = anchorsMap[idx] || 'packages';
    navigate({ pathname: location.pathname, search: `?tab=${tabKey}`, hash: `#${hash}` }, { replace: true });
  };

  // Smooth scroll to the current tab's section after render
  useEffect(() => {
    const refMap = {
      0: packagesRef,
      1: aboutRef,
      2: placesRef,
      3: lakesRef,
      4: monasteriesRef,
      5: offbeatRef,
      6: guideRef,
    };
    const targetRef = refMap[activeTab];
    if (!targetRef?.current) return;

    // account for fixed navbar height (approx)
    const offset = 80;
    const el = targetRef.current;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }, [activeTab]);

  const dest = mergeDestinations(staticDestinations).find((d) => d.slug === slug);

  if (!dest) return <div style={{padding: 40}}>Destination not found.</div>;

  const navigate = useNavigate();
  let packages = [];
  if (dest.slug === "bhutan") {
    packages = mergePackages(bhutanPackages).slice(0, 6);
  } else if (dest.slug === "darjeeling") {
    packages = mergePackages(darjeelingPackages).slice(0, 6);
  } else if (dest.slug === "meghalaya") {
    packages = mergePackages(meghalayaPackages).slice(0, 6);
  } else if (dest.slug === "arunachal" || dest.slug === "arunachal-pradesh") {
    packages = mergePackages(arunachalPackages).slice(0, 6);
  } else if (dest.slug === "gangtok") {
    packages = mergePackages(gangtokPackages).slice(0, 6);
  } else {
    packages = mergePackages(sikkimPackages).slice(0, 6);
  }
  const bestPlaces = dest.highlights || [];
  const aboutDarjeeling = [
    {
      title: "About Darjeeling",
      desc: "Darjeeling, often called the “Queen of the Hills,” is a stunning hill station in West Bengal. It offers breathtaking landscapes, colonial charm, and a rich cultural heritage. Nestled in the Eastern Himalayas, it is famous for its rolling tea gardens, vibrant monasteries, and majestic Kanchenjunga peaks.",
    },
  ];

  return (
    <>
  <Navbar fixed />
      <div className="destination-main-bg">
        <div className="destination-hero" style={{background: `url(${dest.heroImage}) center/cover no-repeat`, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 650, height: '75vh', width: '100%', borderRadius: 0, margin: '0', maxWidth: '100%'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.32)', borderRadius: 0, zIndex: 1}}></div>
          <img 
            src="/Gradient.png" 
            alt="gradient overlay" 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              zIndex: 2,
              pointerEvents: 'none',
              opacity: 1,
              mixBlendMode: 'lighten',
            }} 
          />
          <div
            className="destination-hero-text"
            style={{
              position: 'relative',
              zIndex: 3,
              maxWidth: 600,
              margin: 0,
              padding: '0 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              textAlign: 'left',
              width: '100%'
            }}
          >
            <h1 style={{color: '#111', fontSize: 44, fontWeight: 700, marginBottom: 16}}>{dest.heading}</h1>
            <p style={{color: '#111', fontSize: 20, fontWeight: 400}}>{dest.description}</p>
          </div>
          {/* Right Form */}
          <div className="destination-enquiry-form" style={{position: 'relative', zIndex: 3, minWidth: 340, maxWidth: 400, margin: '0 24px 0 0', background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px rgba(0,0,0,0.08)', padding: '32px 24px', alignSelf: 'center'}}>
            <h2 className="destination-enquiry-title">Get Instant Call Back</h2>
            <form>
              <input type="text" placeholder="Your Name" className="destination-enquiry-input" />
              <input type="text" placeholder="Your Mobile Number" className="destination-enquiry-input" />
              <input type="email" placeholder="Email Id" className="destination-enquiry-input" />
              <input type="text" placeholder="Number Of Rooms" className="destination-enquiry-input" />
              <input type="text" placeholder="Current Location" className="destination-enquiry-input" />
              <button type="submit" className="destination-enquiry-btn">Send Enquiry</button>
            </form>
          </div>
        </div>

        {/* Tabs */}
        <div className="destination-tabs" ref={guideRef}>
          <button className={`destination-tab-btn${activeTab === 0 ? ' active' : ''}`} onClick={() => handleTabChange(0)}>Tour Packages</button>
          <button className={`destination-tab-btn${activeTab === 1 ? ' active' : ''}`} onClick={() => handleTabChange(1)}>About {dest.name}</button>
          <button className={`destination-tab-btn${activeTab === 2 ? ' active' : ''}`} onClick={() => handleTabChange(2)}>Places to visit</button>
          <button className={`destination-tab-btn${activeTab === 3 ? ' active' : ''}`} onClick={() => handleTabChange(3)}>Exploring the Tranquil Lakes</button>
          <button className={`destination-tab-btn${activeTab === 4 ? ' active' : ''}`} onClick={() => handleTabChange(4)}>Monasteries</button>
          <button className={`destination-tab-btn${activeTab === 5 ? ' active' : ''}`} onClick={() => handleTabChange(5)}>Offbeat Places</button>
          <button className={`destination-tab-btn${activeTab === 6 ? ' active' : ''}`} onClick={() => handleTabChange(6)}>Full Tour Guide</button>
        </div>
      {/* Packages Section */}
      <section id="packages" ref={packagesRef} style={{ margin: '40px 0' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 24, paddingLeft: 32, paddingRight: 32 }}>Tour Packages</h2>
          <div className="tour-packages-grid">
            {[...Array(6)].map((_, i) => {
              const pkg = packages[i];
              return (
                <div key={i}>
                  {pkg ? (
                    <a
                      href="#"
                      onClick={e => {
                        e.preventDefault();
                        navigate(`/package/${encodeURIComponent(pkg.slug)}`);
                      }}
                      style={{display: 'block', height: '100%', width: '100%', textDecoration: 'none'}}>
                      <PackageCard image={pkg.image} title={pkg.title} subtitle={pkg.subtitle} />
                    </a>
                  ) : null}
                </div>
              );
            })}
          </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} style={{ margin: '40px 0', background: '#f7f8fa', borderRadius: 16, padding: '40px 32px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1a237e', marginBottom: 18, textAlign: 'left' }}>About {dest.name}</h2>
          <p style={{ fontSize: '1.2rem', color: '#333', marginBottom: 0 }}>{dest.description}</p>
      </section>


      {/* Best Places to Visit Section */}
      <section id="highlights" ref={placesRef} style={{ margin: '40px 0', background: '#f7f8fa', borderRadius: 16, padding: '40px 32px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1a237e', marginBottom: 18, textAlign: 'left' }}>Best Places to Visit in {dest.name} – A Complete Travel Guide</h2>
          {dest.highlights && dest.highlights.length === 0 && (
            <p style={{ fontSize: '1.1rem', color: '#333', marginBottom: 0 }}>No highlights available for this destination.</p>
          )}
          {bestPlaces.map((place, idx) => (
            <div key={idx} style={{ marginBottom: 32, background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: 8 }}>{place.title}</h3>
              {place.content && <div style={{ color: '#222', fontSize: '1rem' }}>{place.content}</div>}
            </div>
          ))}
      </section>
      {dest.lakesSection && (
        <section id="lakes" ref={lakesRef} style={{ margin: '60px 0 0 0', background: '#f7f8fa', borderRadius: 16, padding: '40px 32px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 18, textAlign: 'left', color: '#1a237e' }}>
            {dest.lakesSection.heading}
          </h2>
          <p style={{ fontSize: '1.2rem', color: '#333', marginBottom: 32 }}>{dest.lakesSection.intro}</p>
          <div>
            {dest.lakesSection.lakes && dest.lakesSection.lakes.map((lake, idx) => (
              <div key={idx} style={{ marginBottom: 32, background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: 8 }}>{idx + 1}. {lake.name}</h3>
                <p style={{ marginBottom: 8 }}>{lake.description}</p>
                <ul style={{ marginLeft: 18, marginBottom: 0, color: '#222', fontSize: '1rem' }}>
                  <li><b>Best Time to Visit:</b> {lake.bestTime}</li>
                  <li><b>How to Reach:</b> {lake.howToReach}</li>
                  <li><b>Highlights:</b> {lake.highlights}</li>
                  <li><b>Pro Tip:</b> {lake.proTip}</li>
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Monasteries Section */}
      {dest.monasteriesSection && (
        <section id="monasteries" ref={monasteriesRef} style={{ margin: '60px 0 0 0', background: '#f7f8fa', borderRadius: 16, padding: '40px 32px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 18, textAlign: 'left', color: '#1a237e' }}>
            {dest.monasteriesSection.heading}
          </h2>
          <p style={{ fontSize: '1.2rem', color: '#333', marginBottom: 24 }}>{dest.monasteriesSection.intro}</p>
          {Array.isArray(dest.monasteriesSection.whyVisit) && dest.monasteriesSection.whyVisit.length > 0 && (
            <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', marginBottom: 24 }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: 8 }}>Why Visit</h3>
              <ul style={{ marginLeft: 18 }}>
                {dest.monasteriesSection.whyVisit.map((pt, i) => (
                  <li key={i} style={{ marginBottom: 6 }}>{pt}</li>
                ))}
              </ul>
            </div>
          )}
          {Array.isArray(dest.monasteriesSection.famous) && dest.monasteriesSection.famous.length > 0 && (
            <div>
              {dest.monasteriesSection.famous.map((m, i) => (
                <div key={i} style={{ marginBottom: 24, background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: 8 }}>{m.name}</h3>
                  <p style={{ margin: 0 }}>{m.description}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <Footer />
    </div>
    </>
  );
};

export default DestinationPage;
