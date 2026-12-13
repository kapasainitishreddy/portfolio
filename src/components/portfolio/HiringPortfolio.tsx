"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/data/site";
import { withBasePath } from "@/lib/basePath";
import { MenuIcon } from "./icons";

const engagements = ["Full-time role", "Project or contract", "AI evaluation or governance"] as const;
type Engagement = (typeof engagements)[number];

const cartKey = "sai-nitish-hiring-cart";

function getDraft(form: HTMLFormElement, selected: readonly Engagement[]) {
  const data = new FormData(form);
  const role = String(data.get("role") ?? "").trim();
  const subject = `Portfolio offer for ${role}`;
  const fields = [
    ["Name", data.get("name")],
    ["Role or project", role],
    ["Engagement", selected.join(", ")],
    ["Compensation or budget", data.get("budget")],
    ["Timeline", data.get("timeline")],
    ["Details", data.get("details")],
  ];
  const body = fields.flatMap(([label, value]) => {
    const text = String(value ?? "").trim();
    return text ? [`${label}\r\n${text}`] : [];
  }).join("\r\n\r\n");

  return {
    uri: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    text: `To ${site.email}\r\nSubject ${subject}\r\n\r\n${body}`,
  };
}

function OfferForm({ hidden, selected }: { hidden: boolean; selected: readonly Engagement[] }) {
  const [feedback, setFeedback] = useState("");

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = getDraft(event.currentTarget, selected).uri;
    setFeedback("You can send the draft from your email app or copy it below.");
  }

  async function copyDraft(form: HTMLFormElement | null) {
    if (!form?.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(getDraft(form, selected).text);
      setFeedback("Draft copied. You can paste it into your email app.");
    } catch {
      setFeedback("Clipboard access is unavailable. You can open the draft in your email app.");
    }
  }

  return (
    <form className="hiring-offer-form" hidden={hidden} onSubmit={openDraft} onInput={() => feedback && setFeedback("")}>
      <p>Add the role and terms you have in mind. You can review and send the draft from your email app.</p>
      <p className="hiring-offer-selection">
        <span className="editorial-label">Engagement</span>
        <span>{selected.join(", ")}</span>
      </p>
      <label>Your name<input name="name" required pattern={".*\\S.*"} autoComplete="name" maxLength={120} /></label>
      <label>Role or project<input name="role" required pattern={".*\\S.*"} maxLength={160} /></label>
      <label>Compensation or budget <span>(optional)</span><input name="budget" maxLength={120} /></label>
      <label>Timeline <span>(optional)</span><input name="timeline" maxLength={120} /></label>
      <label>What should I know?<textarea name="details" rows={4} maxLength={1000} /></label>
      <div className="hiring-dialog-actions">
        <button className="editorial-button editorial-button-primary" type="submit">Open email draft</button>
        <button className="editorial-button" type="button" onClick={(event) => void copyDraft(event.currentTarget.form)}>Copy draft</button>
      </div>
      <p className="hiring-feedback" role="status">{feedback}</p>
    </form>
  );
}

export default function HiringPortfolio({ children }: { children: ReactNode }) {
  const [engagement, setEngagement] = useState<Engagement>(engagements[0]);
  const [cart, setCart] = useState<Engagement[]>([]);
  const [view, setView] = useState<"cart" | "offer">("cart");
  const [offerItems, setOfferItems] = useState<readonly Engagement[]>([engagements[0]]);
  const [storageMessage, setStorageMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(window.localStorage.getItem(cartKey) ?? "[]");
      if (Array.isArray(saved)) setCart(engagements.filter((item) => saved.includes(item)));
    } catch {
      setStorageMessage("This browser could not load your saved cart.");
    }
  }, []);

  function saveCart(items: Engagement[]) {
    setCart(items);
    try {
      window.localStorage.setItem(cartKey, JSON.stringify(items));
      setStorageMessage("");
    } catch {
      setStorageMessage("Your cart will be available until you leave this page.");
    }
  }

  function openDialog(next: "cart" | "offer") {
    setView(next);
    if (dialog.current?.open) dialogTitle.current?.focus();
    else dialog.current?.showModal();
  }

  function addToCart() {
    if (!cart.includes(engagement)) saveCart([...cart, engagement]);
    openDialog("cart");
  }

  function makeOffer(items: readonly Engagement[]) {
    setOfferItems(items);
    openDialog("offer");
  }

  return (
    <>
      <header className="editorial-shell editorial-header">
        <a className="editorial-brand" href="#home" aria-label={`${site.name} home`}>
          <span className="editorial-monogram" aria-hidden="true">{site.initials}</span>
          <span>{site.shortName}</span>
        </a>
        <nav className="editorial-nav" aria-label="Portfolio">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#writing">Writing</a>
          <a className="hiring-mobile-resume" href={withBasePath(site.resumeUrl)}>Résumé</a>
        </nav>
        <div className="editorial-header-actions">
          <a className="editorial-resume-link" href={withBasePath(site.resumeUrl)}>Résumé</a>
          <button className="editorial-button" type="button" aria-haspopup="dialog" onClick={() => openDialog("cart")}>
            Cart ({cart.length})
          </button>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="editorial-shell editorial-hero" aria-labelledby="hero-heading">
          <div className="editorial-hero-copy">
            <h1 id="hero-heading">Hire Sai.</h1>
            <p className="hiring-role">Forward Deployed Engineer &amp; AI Product Builder</p>
            <p className="editorial-hero-lede">I find where a workflow breaks, then build AI and data systems that hold up in production.</p>
            <div className="hiring-engagement">
              <label htmlFor="hiring-engagement">Engagement</label>
              <select id="hiring-engagement" value={engagement} onChange={(event) => setEngagement(event.target.value as Engagement)}>
                {engagements.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div className="editorial-hero-actions">
              <button className="editorial-button editorial-button-primary" type="button" aria-haspopup="dialog" onClick={addToCart}>Add to cart</button>
              <button className="editorial-button" type="button" aria-haspopup="dialog" onClick={() => makeOffer([engagement])}>Make an offer</button>
            </div>
            <p className="editorial-status">Open to forward-deployed and applied AI roles</p>
          </div>
          <div className="editorial-hero-art">
            <Image src={withBasePath("/media/screenplay-desk.webp")} width={1122} height={1402} priority unoptimized alt="" />
          </div>
        </section>
        {children}
      </main>

      <dialog ref={dialog} className="hiring-dialog" aria-labelledby="hiring-dialog-title">
        <div className="hiring-dialog-inner">
          <button className="hiring-dialog-close" type="button" aria-label="Close" onClick={() => dialog.current?.close()}><MenuIcon open /></button>
          <h2 id="hiring-dialog-title" ref={dialogTitle} tabIndex={-1}>{view === "cart" ? "Your cart" : "Make an offer"}</h2>
          {view === "cart" && (
            <div className="hiring-cart">
              {cart.length ? (
                <>
                  <ul className="hiring-cart-list">
                    {cart.map((item) => (
                      <li key={item}>
                        <span>{item}</span>
                        <button type="button" aria-label={`Remove ${item}`} onClick={() => saveCart(cart.filter((entry) => entry !== item))}>Remove</button>
                      </li>
                    ))}
                  </ul>
                  <button className="editorial-button editorial-button-primary" type="button" onClick={() => makeOffer(cart)}>Make an offer</button>
                </>
              ) : <p>Your cart is empty. Choose an engagement to save it for an offer.</p>}
              <button className="editorial-button" type="button" onClick={() => dialog.current?.close()}>Continue browsing</button>
              <p className="hiring-feedback" role="status">{storageMessage}</p>
            </div>
          )}
          <OfferForm hidden={view !== "offer"} selected={offerItems} />
        </div>
      </dialog>
    </>
  );
}
