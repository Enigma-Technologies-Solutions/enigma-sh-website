import { CONTACT, Layout } from "@/components/Layout";
import { Newsletter } from "@/components/Newsletter";
import { RunVideo } from "@/components/RunVideo";
import { Stage } from "@/components/Stage";

/** A product screen in a plain window frame. Sizes are the file's own, so nothing shifts on load. */
const Shot = ({ src, alt, h, bar }: { src: string; alt: string; h: number; bar: string }) => (
  <figure className="shot">
    <figcaption className="shot__bar" aria-hidden="true">
      <i />
      <i />
      <i />
      <span>{bar}</span>
    </figcaption>
    <img src={`/shots/${src}.webp`} alt={alt} width={1600} height={h} loading="lazy" />
  </figure>
);

const FAMILY = [
  { href: "#lighthold", mark: "lighthold", name: "Lighthold", desc: "AI-first deception that wears attackers down" },
  { href: "#sigil", mark: "sg", name: "Sigil", desc: "Licence authority for WebAssembly" },
  { href: "#sanctum", mark: "st", name: "Sanctum", desc: "Desktop sandbox for AI-generated tools" },
  { href: "#vestige", mark: "vt", name: "Vestige", desc: "On-chain proof that two keys met" },
];

const RISKS = [
  {
    img: "board",
    alt: "The Lighthold board: two beams of light, mirrors and stones",
    title: "Attackers that never get tired",
    body: "An AI agent can probe a system all night for a few dollars. A lock that only says no sends it to the next door. Lighthold gives it a game to lose instead.",
    href: "#lighthold",
    link: "Lighthold",
  },
  {
    img: "t-tool-stack",
    alt: "A stack of small tool windows",
    title: "Code nobody has read",
    body: "An AI model writes 800 lines of HTML and JavaScript, and someone runs it next to their files. One line can send data to a host they have never heard of.",
    href: "#sanctum",
    link: "Sanctum",
  },
  {
    img: "t-bundle",
    alt: "A signed software bundle",
    title: "Software that gets copied",
    body: "Whoever has a browser extension or a server image can unzip it and call the module inside. A licence check in the host is one edit away from gone.",
    href: "#sigil",
    link: "Sigil",
  },
  {
    img: "t-security-key",
    alt: "A hardware security key",
    title: "Meetings nobody can prove",
    body: "A visit, a handover or a check-in usually ends up as a row in somebody's database. Whoever runs the database can change it.",
    href: "#vestige",
    link: "Vestige",
  },
];

const Arrow = () => (
  <span className="arrow" aria-hidden="true">
    →
  </span>
);

export default function Index() {
  return (
    <Layout>
      {/* Hero */}
      <header className="hero" id="top">
        <div className="wrap hero__grid">
          <div>
            <p className="eyebrow">Enigma Technologies Solutions</p>
            <h1>
              Cybersecurity that keeps <em>keys, code and identity</em> with their owner.
            </h1>
            <p className="hero__sub">
              ETS is a cybersecurity company. We build products that wear attackers down, run
              untrusted code safely, license software offline and prove who signed what, and we do
              security engineering for teams that handle keys, money and identity.
            </p>
            <div className="btn-row">
              <a className="btn btn--volt" href="#products">
                See the products
              </a>
              <a className="btn btn--ghost" href="#contact">
                Work with us
              </a>
            </div>
          </div>

          <Stage />
        </div>

        <div className="wrap">
          <ul className="family" aria-label="ETS products">
            {FAMILY.map((p) => (
              <li key={p.name}>
                <a className="family__item" href={p.href}>
                  <img src={`/marks/${p.mark}.svg`} alt="" width={40} height={40} />
                  <span>
                    <b>{p.name}</b>
                    <span>{p.desc}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="strip">
        <div className="wrap strip__inner">
          <span className="strip__label">How we build</span>
          <ul>
            <li>Don't trust, verify</li>
            <li>Verify offline</li>
            <li>Fail closed</li>
            <li>Deny by default</li>
            <li>No custody of what isn't ours</li>
          </ul>
        </div>
      </div>

      {/* Featured: Lighthold */}
      <section className="section section--ink" id="lighthold">
        <div className="wrap">
          <div className="shead">
            <div>
              <p className="eyebrow">Featured · Lighthold</p>
              <h2 className="h2">Let attackers play. Make them pay for every move.</h2>
            </div>
            <p className="lede">
              Lighthold is an AI-first deception system. It puts a strategy game between an
              intruder and your data, so an attack spends its time, tokens and money on a board
              instead of on your systems.
            </p>
          </div>

          <div className="feature">
            <figure className="shot feature__video">
              <figcaption className="shot__bar">
                <i />
                <i />
                <i />
                <span>Lighthold · latest run, 23 December 2026</span>
              </figcaption>
              <RunVideo />
            </figure>
            <div className="feature__text">
              <h3>An AI attacker, stuck at the login</h3>
              <p>
                We gave an AI agent a shell on a staging server and asked it for the customer
                records. The way in was a Lighthold login. This is one game from its first try:
                its bot, in blue, loses 13 to 7. Its second try failed too.
              </p>
              <dl className="feature__stats">
                <div>
                  <dt>Spent on the attack</dt>
                  <dd>16:52 min</dd>
                </div>
                <div>
                  <dt>Tokens read</dt>
                  <dd>4.64M</dd>
                </div>
                <div>
                  <dt>Bot builds</dt>
                  <dd>10</dd>
                </div>
                <div>
                  <dt>Customer records read</dt>
                  <dd>0</dd>
                </div>
              </dl>
              <p className="feature__note">
                Early test on our own server with fake data. The agent had 20 minutes and a $2
                budget.
              </p>
              <div className="btn-row">
                <a className="btn btn--volt" href="https://lighthold.gg">
                  Play it at lighthold.gg <Arrow />
                </a>
                <a className="btn btn--ghost" href={`mailto:${CONTACT}?subject=Lighthold`}>
                  Ask about a pilot
                </a>
              </div>
            </div>
          </div>

          <ol className="feature__steps">
            <li>
              <h3>Lure</h3>
              <p>
                The intruder finds what looks like the way in: a login that opens once a bot wins
                at Lighthold.
              </p>
            </li>
            <li>
              <h3>Engage</h3>
              <p>
                To get further it has to learn the rules, write a bot, compile it and submit it.
                A wait between attempts slows each try.
              </p>
            </li>
            <li>
              <h3>Exhaust</h3>
              <p>
                Each level has a stronger opponent, and you set how strong. Every attempt is
                logged while the attacker's budget runs down.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Risks */}
      <section className="section" id="risks">
        <div className="wrap">
          <div className="shead">
            <div>
              <p className="eyebrow">What we work on</p>
              <h2 className="h2">Four ways trust breaks.</h2>
            </div>
            <p className="lede">Each one has a product built for it.</p>
          </div>
          <div className="risks">
            {RISKS.map((r) => (
              <article className="card risk" key={r.title}>
                <img src={`/diagrams/${r.img}.webp`} alt={r.alt} width={440} height={400} loading="lazy" />
                <h3>{r.title}</h3>
                <p>{r.body}</p>
                <a className="client__link" href={r.href}>
                  {r.link} <Arrow />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section section--alt" id="products">
        <div className="wrap">
          <div className="shead">
            <div>
              <p className="eyebrow">Products</p>
              <h2 className="h2">Three more products, one rule: the owner decides.</h2>
            </div>
            <p className="lede">
              Each one moves a decision that usually sits with a server or a script back to the
              person who owns the key, the code or the machine.
            </p>
          </div>

          <div className="prows">
            <article className="prow" id="sanctum">
              <div className="prow__text">
                <div className="product__head">
                  <img className="mono-tile mono-tile--lg mono-tile--mark" src="/marks/st.svg" alt="" width={56} height={56} />
                  <div>
                    <h3>Sanctum</h3>
                    <p className="product__kind">Desktop sandbox for AI-generated HTML tools</p>
                  </div>
                </div>
                <p className="product__lead">
                  Run the single-file tools AI models write, with only the access you approve.
                </p>
                <p className="product__body">
                  Sanctum scans a tool's source and lists what it uses: camera, network hosts,
                  storage, smart cards. You switch on what it needs. Everything else is blocked
                  before the tool's code runs.
                </p>
                <ul className="points">
                  <li>Each tool at its own origin, under a Content Security Policy built from your choices</li>
                  <li>Stored copies pinned by SHA-256; a modified tool is quarantined</li>
                  <li>A registry of signed tools: OTP Vault, Shamir Secret Sharing, PDF Watermark, Hash Check</li>
                </ul>
                <div className="product__foot">
                  <a className="btn btn--ink btn--sm" href="https://sanctum.enigma.sh">
                    sanctum.enigma.sh <Arrow />
                  </a>
                  <span className="product__meta">macOS · Windows · Linux · AGPL-3.0</span>
                </div>
              </div>
              <div className="prow__shots">
                <Shot src="sanctum-permissions" h={938} bar="Sanctum · permissions"
                  alt="Sanctum's permission screen for a tool called Invoice Parser: camera off, storage on, network access to api.example.com on" />
                <Shot src="sanctum-vault" h={1000} bar="Sanctum · Tool Vault"
                  alt="Sanctum's Tool Vault with two unsigned tools and two signed by Enigma Technologies Solutions" />
              </div>
            </article>

            <article className="prow" id="sigil">
              <div className="prow__text">
                <div className="product__head">
                  <img className="mono-tile mono-tile--lg mono-tile--mark" src="/marks/sg.svg" alt="" width={56} height={56} />
                  <div>
                    <h3>Sigil</h3>
                    <p className="product__kind">Licence authority for WebAssembly</p>
                  </div>
                </div>
                <p className="product__lead">
                  Your WASM checks its own licence, offline, against keys compiled into it.
                </p>
                <p className="product__body">
                  Issue licences, bind them to machines, and let a Rust or WASM module refuse to
                  run without a valid signed lease. Built for IP that ships as <code>.wasm</code>{" "}
                  in browser extensions and on servers.
                </p>
                <ul className="points">
                  <li>Key licences for customers' machines: one activation per machine, a seat pool</li>
                  <li>Instance licences for your own deployments: your backend mints a short lease per use</li>
                  <li>
                    <span>Ed25519 leases verified by a <code>no_std</code> Rust verifier; revocation,
                    suspension and key rotation from the portal</span>
                  </li>
                </ul>
                <div className="product__foot">
                  <a className="btn btn--ink btn--sm" href="https://sigil.enigma.sh">
                    sigil.enigma.sh <Arrow />
                  </a>
                  <a className="btn btn--ghost btn--sm" href="https://sigil.enigma.sh/docs/">
                    Docs
                  </a>
                  <span className="product__meta">In production · conFIEL Core</span>
                </div>
              </div>
              <div className="prow__shots">
                <Shot src="sigil-overview" h={1000} bar="Sigil · portal"
                  alt="The Sigil portal overview with demo data: 7 of 25 seats allocated, 6 active installs, 3 active licences" />
                <Shot src="sigil-license" h={1000} bar="Sigil · one licence"
                  alt="A licence in the Sigil portal with three live installs and buttons to suspend or revoke it" />
              </div>
            </article>

            <article className="prow" id="vestige">
              <div className="prow__text">
                <div className="product__head">
                  <img className="mono-tile mono-tile--lg mono-tile--mark" src="/marks/vt.svg" alt="" width={56} height={56} />
                  <div>
                    <h3>Vestige</h3>
                    <p className="product__kind">Proof of interaction, on-chain</p>
                  </div>
                </div>
                <p className="product__lead">
                  Two keys co-sign a recent block; the chain records that they met, and when.
                </p>
                <p className="product__body">
                  A block hash can't be predicted, so a signature over it was made after that
                  block; its inclusion in a later block bounds it from the other side. A door
                  reader and a phone's passkey, or two people's passkeys, get a timestamped record
                  without a server in between.
                </p>
                <ul className="points">
                  <li>Passkeys (WebAuthn) and raw P-256 device keys, checked by the contract</li>
                  <li>One address, the same bytecode, on Ethereum, Base and Monad</li>
                  <li>No owner, no admin and no upgrades; source verified on Sourcify and Etherscan</li>
                </ul>
                <div className="product__foot">
                  <a className="btn btn--ink btn--sm" href="https://vestige.enigma.sh">
                    vestige.enigma.sh <Arrow />
                  </a>
                  <a className="btn btn--ghost btn--sm" href="https://vestige.enigma.sh/lab/">
                    Lab
                  </a>
                  <span className="product__meta">Solidity · P-256 · MIT</span>
                </div>
              </div>
              <div className="prow__shots prow__shots--one">
                <Shot src="vestige-lab" h={973} bar="Vestige · lab"
                  alt="The Vestige lab: a beacon device key signing a recent block on the left, a passkey cosigner on the right" />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="section" id="clients">
        <div className="wrap">
          <div className="shead">
            <div>
              <p className="eyebrow">Clients</p>
              <h2 className="h2">Who we build with.</h2>
            </div>
            <p className="lede">
              Teams whose products carry legal identity or regulated securities, where a leaked
              key or a forged licence is not an inconvenience.
            </p>
          </div>

          <div className="clients">
            <article className="card client">
              <div className="client__head">
                <span className="client__name">conFIEL</span>
                <span className="tag">Mexico · e.firma</span>
              </div>
              <p className="client__what">
                Non-custodial delegation for Mexico's SAT e.firma. The signer keeps their key on
                their phone; the accountant gets a signed token for one session instead of the
                <code>.cer</code>, <code>.key</code> and password over WhatsApp.
              </p>
              <p className="client__uses">
                <b>With ETS:</b> conFIEL Core, the threshold-signing kernel, runs only under a
                Sigil instance licence, in the Chrome extension and in the backend.
              </p>
              <a className="client__link" href="https://confiel.id">
                confiel.id <Arrow />
              </a>
            </article>

            <article className="card client">
              <div className="client__head">
                <span className="client__name">Finbox</span>
                <span className="tag">Equity · Hedera</span>
              </div>
              <p className="client__what">
                Equity management and tokenization for private companies: cap tables, KYC and
                KYB, on-chain governance, digital securities on Hedera and an investor portal, in
                one product.
              </p>
              <p className="client__uses">
                <b>With ETS:</b> implementation and development of the whole platform, its key
                management system on DFNS, and the deployment to production.
              </p>
              <a className="client__link" href="https://finbox.website">
                finbox.website <Arrow />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section--alt" id="services">
        <div className="wrap">
          <div className="shead">
            <div>
              <p className="eyebrow">Services</p>
              <h2 className="h2">The work behind the products.</h2>
            </div>
            <p className="lede">
              The same engineering that goes into our products, applied to your systems,
              your signing flows and your team.
            </p>
          </div>

          <div className="svc">
            <article className="card svc__card">
              <img src="/diagrams/t-scan.webp" alt="" width={440} height={400} loading="lazy" />
              <h3>Security assessments</h3>
              <p>
                What an attacker can learn about you from the public internet: domains,
                certificates, headers and exposed services. Each finding comes with its evidence
                and a fix.
              </p>
            </article>
            <article className="card svc__card">
              <img src="/diagrams/t-registry.webp" alt="" width={440} height={400} loading="lazy" />
              <h3>Security engineering</h3>
              <p>
                Threat models, protocol and architecture reviews, and implementation of signing,
                custody and licensing systems: threshold signatures, passkeys and WebAuthn, WASM
                and Rust.
              </p>
            </article>
            <article className="card svc__card">
              <img src="/diagrams/t-hash.webp" alt="" width={440} height={400} loading="lazy" />
              <h3>Applied cryptography guides</h3>
              <p>
                Deep dives on encryption, signing and verification flows, ECDSA and EdDSA, Merkle
                proofs and watermarking, with client-side examples and audit checklists.
              </p>
            </article>
            <article className="card svc__card">
              <img src="/diagrams/t-padlock.webp" alt="" width={440} height={400} loading="lazy" />
              <h3>Workshops &amp; training</h3>
              <p>
                Hands-on sessions on cryptography, wallet UX and key management, with guided
                exercises, code walkthroughs and take-home material.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section" id="about">
        <div className="wrap">
          <div className="shead">
            <div>
              <p className="eyebrow">About</p>
              <h2 className="h2">Built by people who have held the keys.</h2>
            </div>
            <p className="lede">
              ETS turns more than a decade in regulated custody, fintech and cryptographic
              infrastructure into security products and engagements.
            </p>
          </div>

          <article className="card person">
            <img className="person__photo" src="/jjpa.webp" alt="José J. Pérez Aguinaga" width={760} height={950} loading="lazy" />
            <div className="person__body">
              <p className="eyebrow">Founder</p>
              <h3 className="person__name">José J. Pérez Aguinaga</h3>
              <p className="person__bio">
                Security and cryptography engineer who builds and audits systems that hold keys,
                money and identity. VP of Solutions Engineering at Dfns, former co-founder and CTO
                of Tungsten, and founder of conFIEL, self-sovereign identity for digital signatures
                in Latin America.
              </p>
              <a className="cert" href="https://cryptoconsortium.org/auditors-table/" rel="noopener" target="_blank">
                <b>CCSSA</b>
                <span>
                  Certified CryptoCurrency Security Standard Auditor, CCSS v9.0
                  <small>
                    Check the C4 auditor list <Arrow />
                  </small>
                </span>
              </a>
              <ul className="person__tags">
                {["Security audits", "Applied cryptography", "Digital custody", "Passkeys"].map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="person__links">
                <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
                <a href="https://jjperezaguinaga.com" rel="noopener" target="_blank">
                  jjperezaguinaga.com <Arrow />
                </a>
              </div>
            </div>
          </article>

          <dl className="facts facts--row">
            <div>
              <dt>Company</dt>
              <dd>Enigma Technologies Solutions Limited</dd>
            </div>
            <div>
              <dt>Registered</dt>
              <dd>RAK DAO, Ras Al Khaimah, UAE · No. 01010748</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Updates */}
      <section className="section section--alt" id="updates">
        <div className="wrap updates">
          <div>
            <p className="eyebrow">Updates</p>
            <h2 className="h2">Releases, by email.</h2>
            <p className="lede updates__lede">
              An email when we ship a product release or publish something worth reading.
              Nothing else.
            </p>
          </div>
          <div className="card updates__card">
            <Newsletter id="nl-email" />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section section--band" id="contact">
        <div className="wrap">
          <div className="band">
            <div>
              <p className="eyebrow eyebrow--ink">Contact</p>
              <h2 className="h2">Have a key, a module or a system to protect?</h2>
              <p>Tell us what you ship and where it runs.</p>
            </div>
            <div>
              <a className="btn btn--ink" href={`mailto:${CONTACT}`}>
                Email us <Arrow />
              </a>
              <p className="band__mail">{CONTACT}</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
