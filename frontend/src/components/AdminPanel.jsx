import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { arunachalPackages, gangtokPackages, meghalayaPackages, darjeelingPackages, bhutanPackages as bhutanBase, sikkimPackages as sikkimBase } from "../data/packages";
import { readUserPackages, upsertPackage, deletePackage, mergePackages } from "../data/packageStore";
import { destinations as staticDestinations } from "../data/destinations";
import { readUserDestinations, upsertDestination, deleteDestination, mergeDestinations } from "../data/destinationStore";
import { readDestinationTabs, setTabsForDestination, removeTabsForDestination } from "../data/destinationTabs";
import "../AdminPanel.css";

const initialForm = { image: "", title: "", subtitle: "Tour Packages", slug: "", destinationSlug: "", days: "", price: "", description: "", inclusions: [], exclusions: [], faq: [], itinerary: [] };
const initialDestForm = { slug: "", name: "", image: "", heroImage: "", heading: "", description: "", lakesSection: null, monasteriesSection: null, highlights: [] };

const AdminPanel = () => {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(() => sessionStorage.getItem("admin.auth") === "yes");
  const [secret, setSecret] = useState("");

  const staticAll = useMemo(() => (
    [
      ...bhutanBase,
      ...sikkimBase,
      ...darjeelingPackages,
      ...meghalayaPackages,
      ...arunachalPackages,
      ...gangtokPackages,
    ]
  ), []);

  const [userList, setUserList] = useState(() => readUserPackages());
  const merged = useMemo(() => mergePackages(staticAll), [staticAll, userList]);

  const [form, setForm] = useState(initialForm);
  const [editingSlug, setEditingSlug] = useState("");

  const [destForm, setDestForm] = useState(initialDestForm);
  const [editingDestSlug, setEditingDestSlug] = useState("");
  const [userDests, setUserDests] = useState(() => readUserDestinations());
  const mergedDests = useMemo(() => mergeDestinations(staticDestinations), [userDests]);
  const [openPreview, setOpenPreview] = useState("");
  const [showPkgForm, setShowPkgForm] = useState(false);
  const [showDestForm, setShowDestForm] = useState(false);

  const [editingTabsSlug, setEditingTabsSlug] = useState("");
  const [tabsForm, setTabsForm] = useState([]);
  const [showTabsForm, setShowTabsForm] = useState(false);

  const destinationPackages = useMemo(() => {
    const map = {};

    merged.forEach(pkg => {
      if (pkg.destinationSlug) {
        (map[pkg.destinationSlug] = map[pkg.destinationSlug] || []).push(pkg);
      }
    });

    const legacy = merged.filter(p => !p.destinationSlug);

    const lc = v => (v||'').toLowerCase();

    legacy.forEach(p => {
      const slugLC = lc(p.slug);
      const titleLC = lc(p.title);

      if (slugLC.includes('sikkim') || titleLC.includes('sikkim')) {
        if (!titleLC.includes('bhutan') && !slugLC.includes('bhutan')) {
          (map['north-sikkim'] = map['north-sikkim'] || []).push(p);
        }
      }
      if ((slugLC.includes('gangtok') || titleLC.includes('gangtok')) && !titleLC.includes('bhutan')) {
        (map['gangtok'] = map['gangtok'] || []).push(p);
      }
      if (slugLC.includes('darjeeling') || titleLC.includes('darjeeling')) {
        (map['darjeeling'] = map['darjeeling'] || []).push(p);
      }
      if (slugLC.includes('bhutan') || titleLC.includes('bhutan')) {
        (map['bhutan'] = map['bhutan'] || []).push(p);
      }
      if (slugLC.includes('meghalaya') || titleLC.includes('meghalaya')) {
        (map['meghalaya'] = map['meghalaya'] || []).push(p);
      }
      if (slugLC.includes('arunachal') || titleLC.includes('arunachal')) {
        (map['arunachal-pradesh'] = map['arunachal-pradesh'] || []).push(p);
      }
    });

    Object.keys(map).forEach(key => {
      const seen = new Set();
      const arr = map[key];
      map[key] = arr.filter(pkg => {
        const id = pkg.slug;
        if (seen.has(id)) return false;
        seen.add(id); return true;
      }).sort((a,b)=> (a.title||'').localeCompare(b.title||''));
    });
    return map;
  }, [merged, mergedDests]);

  const scrollToPackageForm = () => {
    const el = document.querySelector('.admin-card form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  const handleDestImageFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setDestForm(prev => ({ ...prev, image: typeof dataUrl === 'string' ? dataUrl : prev.image }));
    };
    reader.readAsDataURL(file);
  };
  const handleDestHeroFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setDestForm(prev => ({ ...prev, heroImage: typeof dataUrl === 'string' ? dataUrl : prev.heroImage }));
    };
    reader.readAsDataURL(file);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if ((secret || "").trim() === (import.meta.env.VITE_ADMIN_KEY || "admin123")) {
      sessionStorage.setItem("admin.auth", "yes");
      setAuth(true);
    } else {
      alert("Invalid admin key");
    }
  };

  const startEdit = (pkg) => {
    setEditingSlug(pkg.slug);
    setForm({
      image: pkg.image || "",
      title: pkg.title || "",
      subtitle: pkg.subtitle || "Tour Packages",
      slug: pkg.slug || "",
      destinationSlug: pkg.destinationSlug || "",
      days: pkg.days || "",
      price: pkg.price || "",
      description: pkg.description || "",
      inclusions: Array.isArray(pkg.inclusions) ? pkg.inclusions : [],
      exclusions: Array.isArray(pkg.exclusions) ? pkg.exclusions : [],
      faq: Array.isArray(pkg.faq) ? pkg.faq : [],
      itinerary: Array.isArray(pkg.itinerary) ? pkg.itinerary : [],
    });
    setShowPkgForm(true);
    setTimeout(scrollToPackageForm, 50);
  };

  const clearForm = () => {
    setEditingSlug("");
    setForm(initialForm);
    setShowPkgForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.slug) {
      alert("Slug is required and must be unique");
      return;
    }
    upsertPackage({ ...form });
    setUserList(readUserPackages());
    clearForm();
  };

  const handleImageFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setForm(prev => ({ ...prev, image: typeof dataUrl === 'string' ? dataUrl : prev.image }));
    };
    reader.readAsDataURL(file);
  };

  const handleDelete = (slug) => {
    if (!window.confirm("Delete this package?")) return;
    deletePackage(slug);
    setUserList(readUserPackages());
    if (editingSlug === slug) clearForm();
  };

  const handleEditTabs = (slug, destName) => {
    setEditingTabsSlug(slug);
    setTabsForm(readDestinationTabs()[slug] || [
      { label: 'Tour Packages' },
      { label: `About ${destName}` },
      { label: 'Places to visit' },
      { label: 'Exploring the Tranquil Lakes' },
      { label: 'Monasteries' },
      { label: 'Offbeat Places' },
      { label: 'Full Tour Guide' },
    ]);
    setShowTabsForm(true);
  };

  const handleTabsFormChange = (idx, value) => {
    setTabsForm(tabsForm.map((tab, i) => i === idx ? { ...tab, label: value } : tab));
  };
  const handleAddTab = () => setTabsForm([...tabsForm, { label: '' }]);
  const handleRemoveTab = idx => setTabsForm(tabsForm.filter((_, i) => i !== idx));
  const handleSaveTabs = () => {
    setTabsForDestination(editingTabsSlug, tabsForm.filter(t => t.label.trim()));
    setShowTabsForm(false);
    setEditingTabsSlug("");
  };
  const handleDeleteTabs = () => {
    removeTabsForDestination(editingTabsSlug);
    setShowTabsForm(false);
    setEditingTabsSlug("");
  };

  if (!auth) {
    return (
      <div className="login-card admin-card">
        <h2 className="login-title">Admin Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input type="password" placeholder="Enter admin key" value={secret} onChange={(e) => setSecret(e.target.value)} />
          <button type="submit" className="btn-primary">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-wrap">
      <div className="admin-header">
        <h1 className="admin-title">Admin Panel</h1>
        <div className="admin-actions">
          <button className="btn" onClick={() => { sessionStorage.removeItem("admin.auth"); setAuth(false); }}>Logout</button>
          <button className="btn" onClick={() => navigate("/")}>Go Home</button>
        </div>
      </div>

      {showPkgForm && (
        <div className="admin-card package-form-block" id="package-form">
          <div className="card-head-row">
            <h2>{editingSlug ? "Edit Package" : "Add Package"}</h2>
            <div className="item-actions">
              <button className="btn-tertiary" onClick={() => { clearForm(); }}>Close</button>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="form-grid">
            <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <input placeholder="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
            <input placeholder="Slug (unique)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
            <select value={form.destinationSlug} onChange={(e)=> setForm({ ...form, destinationSlug: e.target.value })}>
              <option value="">-- Destination (optional) --</option>
              {mergedDests.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)}
            </select>
            <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            <input type="file" accept="image/*" onChange={handleImageFile} />
            <input placeholder="Days (e.g., 5N/6D)" value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} />
            <input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <textarea placeholder="Description" style={{ gridColumn: "1 / -1" }} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <textarea placeholder="Inclusions (one per line)" style={{ gridColumn: "1 / -1" }}
              value={(form.inclusions || []).join("\n")} onChange={(e) => setForm({ ...form, inclusions: e.target.value.split(/\n/).map(s => s.trim()).filter(Boolean) })} />
            <textarea placeholder="Exclusions (one per line)" style={{ gridColumn: "1 / -1" }}
              value={(form.exclusions || []).join("\n")} onChange={(e) => setForm({ ...form, exclusions: e.target.value.split(/\n/).map(s => s.trim()).filter(Boolean) })} />
            <textarea placeholder='FAQ JSON (e.g., [{"q":"","a":""}])' style={{ gridColumn: "1 / -1" }}
              value={JSON.stringify(form.faq || [])}
              onChange={(e) => { try { const v = JSON.parse(e.target.value); setForm({ ...form, faq: Array.isArray(v) ? v : [] }); } catch { /* ignore */ } }} />
            <textarea placeholder='Itinerary JSON (e.g., [{"day":"Day 1","details":["..."]}])' style={{ gridColumn: "1 / -1" }}
              value={JSON.stringify(form.itinerary || [])}
              onChange={(e) => { try { const v = JSON.parse(e.target.value); setForm({ ...form, itinerary: Array.isArray(v) ? v : [] }); } catch { /* ignore */ } }} />
            <div className="form-actions">
              <button type="submit" className="btn-primary">{editingSlug ? "Save" : "Add"}</button>
              <button type="button" className="btn-tertiary" onClick={clearForm}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-grid dests-only" style={{ marginTop: 24 }}>
        {showDestForm && (
          <div className="admin-card dest-form-block">
            <div className="card-head-row">
              <h2>{editingDestSlug ? "Edit Destination" : "Add Destination"}</h2>
              <div className="item-actions">
                <button className="btn-tertiary" onClick={()=> { setShowDestForm(false); setEditingDestSlug(""); setDestForm(initialDestForm); }}>Close</button>
              </div>
            </div>
            <form className="form-grid" onSubmit={(e) => {
              e.preventDefault();
              if (!destForm.slug) { alert("Destination slug required"); return; }
              upsertDestination({ ...destForm });
              setUserDests(readUserDestinations());
              setEditingDestSlug("");
              setDestForm(initialDestForm);
              setShowDestForm(false);
            }}>
              <input placeholder="Slug (unique)" value={destForm.slug} onChange={(e) => setDestForm({ ...destForm, slug: e.target.value })} />
              <input placeholder="Name" value={destForm.name} onChange={(e) => setDestForm({ ...destForm, name: e.target.value })} />
              <input placeholder="Image URL" value={destForm.image} onChange={(e) => setDestForm({ ...destForm, image: e.target.value })} />
              <input type="file" accept="image/*" onChange={handleDestImageFile} />
              <input placeholder="Hero Image URL" value={destForm.heroImage} onChange={(e) => setDestForm({ ...destForm, heroImage: e.target.value })} />
              <input type="file" accept="image/*" onChange={handleDestHeroFile} />
              <input placeholder="Heading" value={destForm.heading} onChange={(e) => setDestForm({ ...destForm, heading: e.target.value })} />
              <textarea placeholder="Description" style={{ gridColumn: "1 / -1" }} value={destForm.description} onChange={(e) => setDestForm({ ...destForm, description: e.target.value })} />
              <textarea placeholder='Lakes Section JSON or leave blank' style={{ gridColumn: "1 / -1" }} value={destForm.lakesSection ? JSON.stringify(destForm.lakesSection) : ""}
                onChange={(e) => { try { const v = e.target.value ? JSON.parse(e.target.value) : null; setDestForm({ ...destForm, lakesSection: v }); } catch {} }} />
              <textarea placeholder='Monasteries Section JSON or leave blank' style={{ gridColumn: "1 / -1" }} value={destForm.monasteriesSection ? JSON.stringify(destForm.monasteriesSection) : ""}
                onChange={(e) => { try { const v = e.target.value ? JSON.parse(e.target.value) : null; setDestForm({ ...destForm, monasteriesSection: v }); } catch {} }} />
              <textarea placeholder='Highlights JSON (e.g., [{"title":"","content":""}])' style={{ gridColumn: "1 / -1" }} value={JSON.stringify(destForm.highlights || [])}
                onChange={(e) => { try { const v = JSON.parse(e.target.value); setDestForm({ ...destForm, highlights: Array.isArray(v) ? v : [] }); } catch {} }} />
              <div className="form-actions" style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: 10, position: 'relative' }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn-primary">{editingDestSlug ? "Save" : "Add"}</button>
                  <button type="button" className="btn-tertiary" onClick={() => { setEditingDestSlug(""); setDestForm(initialDestForm); setShowDestForm(false); }}>Cancel</button>
                </div>
                {editingDestSlug && (
                  <button type="button" className="btn-tertiary" style={{ position: 'absolute', right: 0 }} onClick={() => { handleEditTabs(editingDestSlug, destForm.name); setShowDestForm(false); setEditingDestSlug(""); }}>Edit Tabs</button>
                )}
              </div>
            </form>
          </div>
        )}

        <div className="admin-card dests-list-card">
          <div className="card-head-row">
            <h2>Destinations</h2>
            <div className="item-actions">
              <button className="btn-small" onClick={()=> { setShowDestForm(true); setEditingDestSlug(""); setDestForm(initialDestForm); }}>+ Add Destination</button>
            </div>
          </div>
          <div className="list">
            {mergedDests.map((d) => (
              <div key={d.slug} className={`list-item dest-item ${openPreview===d.slug? 'open-preview':''}`}>
                <img className="thumb" src={d.image} alt={d.name} />
                <div>
                  <div className="item-title">{d.name}</div>
                  <div className="item-sub">{d.slug}</div>
                </div>
                <div className="item-actions">
                  <button className="btn-tertiary" onClick={e => {
                    e.preventDefault();
                    setShowDestForm(true);
                    setEditingDestSlug(d.slug);
                    setDestForm({ slug: d.slug || "", name: d.name || "", image: d.image || "", heroImage: d.heroImage || "", heading: d.heading || "", description: d.description || "", lakesSection: d.lakesSection || null, monasteriesSection: d.monasteriesSection || null, highlights: Array.isArray(d.highlights) ? d.highlights : [] });
                    setTimeout(()=> { document.querySelector('.dest-form-block')?.scrollIntoView({behavior:'smooth'}); }, 30);
                  }}>Edit</button>
                  <button className="btn-danger" onClick={() => { if (!window.confirm("Delete this destination?")) return; deleteDestination(d.slug); setUserDests(readUserDestinations()); if (editingDestSlug === d.slug) { setEditingDestSlug(""); setDestForm(initialDestForm); } }}>Delete</button>
                  <button className="btn-tertiary eye-btn" title="Preview Packages" onClick={()=> setOpenPreview(s => s===d.slug? "": d.slug)}>{openPreview===d.slug? 'Hide':'👁'}</button>
                </div>
                {openPreview===d.slug && (
                  <div className="dest-preview">
                    <div className="dest-preview-head">
                      <strong>Packages</strong>
                      <button className="btn-small add-inline" onClick={()=> { clearForm(); setForm(f=> ({...f, destinationSlug: d.slug, subtitle: 'Tour Packages'})); setShowPkgForm(true); setTimeout(scrollToPackageForm, 40); }}>+ Add Tour Package</button>
                    </div>
                    <div className="dest-preview-list">
                      {(destinationPackages[d.slug]||[]).map(p => (
                        <div key={p.slug} className="dest-preview-item">
                          <div className="dp-left">
                            {p.image ? <img src={p.image} alt={p.title} />: null}
                            <div className="dp-text">
                              <div className="dp-title">{p.title}</div>
                              <div className="dp-sub">{p.slug}</div>
                            </div>
                          </div>
                          <div className="dp-actions">
                            <button className="btn-mini" onClick={()=> startEdit(p)}>Edit</button>
                            <button className="btn-mini danger" onClick={()=> handleDelete(p.slug)}>Remove</button>
                          </div>
                        </div>
                      ))}
                      {(destinationPackages[d.slug]||[]).length===0 && <div className="empty-note">No packages linked.</div>}
                    </div>
                  </div>
                )}
              </div>
            ))}
            {mergedDests.length === 0 ? <div>No destinations.</div> : null}
          </div>
        </div>
      </div>

      {/* Tabs Edit Modal (above Destinations section) */}
      {showTabsForm && (
        <div style={{ position: 'fixed', left: 0, right: 0, top: 0, zIndex: 2000, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: '100vh', pointerEvents: 'none' }}>
          <div className="admin-card tabs-form-block" style={{ marginTop: 48, pointerEvents: 'auto' }}>
            <div className="card-head-row">
              <h2>Edit Destination Tabs</h2>
              <div className="item-actions">
                <button className="btn-tertiary" onClick={() => { setShowTabsForm(false); setEditingTabsSlug(""); }}>Close</button>
              </div>
            </div>
            <form className="form-grid" onSubmit={e => { e.preventDefault(); handleSaveTabs(); }}>
              {tabsForm.map((tab, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input value={tab.label} onChange={e => handleTabsFormChange(idx, e.target.value)} placeholder={`Tab ${idx+1} label`} style={{ flex: 1 }} />
                  <button type="button" className="btn-mini danger" onClick={() => handleRemoveTab(idx)} disabled={tabsForm.length <= 1}>Remove</button>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button type="button" className="btn-mini" onClick={handleAddTab}>+ Add Tab</button>
                <button type="submit" className="btn-primary">Save</button>
                <button type="button" className="btn-danger" onClick={handleDeleteTabs}>Delete All</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;


