export const SHOPIFY_LIQUID_SECTION = `{% comment %}
  LUXOX – Hybrid Editorial Partnership Landing Page
  Combines Swiss-minimal full-bleed hero with bottom-bleed lowercase wordmark,
  dark espresso 3-column modular grid, warm linen filterable showcase,
  soft stone spotlight carousel, OEM underline tabs, native Shopify form, and obsidian footer.
  Save as: sections/luxox-partnership.liquid (Preserves Dawn header & footer).
{% endcomment %}

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">

{% style %}
  #luxox-partner-{{ section.id }} {
    --lux-white: #FFFFFF;
    --lux-mist: #F4F5F6;
    --lux-linen: #F7F3EE;
    --lux-stone: #E5E2DC;
    --lux-espresso: {{ section.settings.bg_espresso }};
    --lux-espresso-line: #47403B;
    --lux-obsidian: #121110;
    --lux-ink: {{ section.settings.text_primary }};
    --lux-muted: #5A6066;
    --lux-gold: {{ section.settings.accent_gold }};
    --lux-bronze: {{ section.settings.accent_bronze }};
    font-family: 'Plus Jakarta Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
    background: var(--lux-white);
    color: var(--lux-ink);
    line-height: 1.65;
    overflow-x: clip;
  }
  #luxox-partner-{{ section.id }} *, #luxox-partner-{{ section.id }} *::before, #luxox-partner-{{ section.id }} *::after { box-sizing: border-box; }
  .lux-wrap { max-width: 1440px; margin: 0 auto; padding: 0 24px; }
  @media (min-width: 768px) { .lux-wrap { padding: 0 40px; } }
  @media (min-width: 1200px) { .lux-wrap { padding: 0 48px; } }

  /* 1. RIGAS Full-bleed Hero + bottom-bleed wordmark */
  .lux-hero-media { position: relative; height: 76svh; min-height: 460px; max-height: 820px; overflow: hidden; background: #ECEEEF; }
  .lux-hero-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; animation: lux-settle 1.4s cubic-bezier(0.16,1,0.3,1) both; }
  .lux-hero-scrim { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(255,255,255,0.2), transparent, rgba(17,18,20,0.48)); }
  .lux-hero-side { display: none; position: absolute; right: 48px; top: 50%; transform: translateY(-50%); z-index: 2; text-align: right; color: #FFF; font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; line-height: 1.6; }
  @media (min-width: 640px) { .lux-hero-side { display: block; } }
  .lux-bleed { position: absolute; inset-x: 0; bottom: 0; z-index: 2; margin: 0; font-weight: 800; text-transform: lowercase; color: #FFF; line-height: 0.78; letter-spacing: -0.06em; padding: 0 16px; transform: translateY(14%); white-space: nowrap; pointer-events: none; user-select: none; text-align: center; }
  .lux-hero-word { font-size: clamp(4.6rem, 19.5vw, 18.5rem); animation: lux-word-rise 1s 120ms cubic-bezier(0.16,1,0.3,1) both; }
  .lux-manifesto { max-width: 1060px; margin: 0 auto; padding: 72px 24px 88px; text-align: center; }
  .lux-manifesto h1 { margin: 0; font-size: clamp(1.65rem, 3.3vw, 2.75rem); font-weight: 500; line-height: 1.24; letter-spacing: -0.03em; }

  .lux-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 48px; padding: 0 32px; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none; border: 1px solid transparent; cursor: pointer; transition: all 200ms ease; }
  .lux-btn-dark { background: var(--lux-ink); color: #FFF; }
  .lux-btn-dark:hover { background: var(--lux-bronze); color: #FFF; }
  .lux-btn-outline { background: #FFF; border-color: var(--lux-ink); color: var(--lux-ink); }
  .lux-btn-outline:hover { border-color: var(--lux-bronze); color: var(--lux-bronze); }

  /* 2. LE FRIANCE Dark Espresso Modular Grid */
  .lux-modular { background: var(--lux-espresso); color: #FFF; border-top: 1px solid var(--lux-espresso-line); }
  .lux-mod-head { text-align: center; padding: 68px 24px; border-bottom: 1px solid var(--lux-espresso-line); }
  .lux-mod-head h2 { margin: 0 auto; font-size: clamp(1.85rem, 3.4vw, 3rem); font-weight: 500; letter-spacing: -0.03em; max-width: 660px; }
  .lux-mod-grid { display: grid; grid-template-columns: 1fr; }
  @media (min-width: 1024px) { .lux-mod-grid { grid-template-columns: 3fr 6fr 3fr; } }
  .lux-mod-cell { padding: 32px; border-bottom: 1px solid var(--lux-espresso-line); display: flex; flex-direction: column; justify-content: space-between; gap: 28px; }
  @media (min-width: 1024px) { .lux-mod-cell { border-bottom: 0; border-right: 1px solid var(--lux-espresso-line); } .lux-mod-cell:last-child { border-right: 0; } }
  .lux-pill { padding: 6px 14px; font-size: 10.5px; font-weight: 600; letter-spacing: 0.1em; border: 1px solid #4E4640; background: transparent; color: #9E958C; cursor: pointer; transition: all 180ms ease; }
  .lux-pill[aria-selected="true"] { background: #FFF; border-color: #FFF; color: var(--lux-ink); }
  .lux-spot-card { background: #FFF; color: var(--lux-ink); overflow: hidden; }
  .lux-spot-media { aspect-ratio: 16/11; overflow: hidden; background: #EAE4DC; }
  .lux-spot-media img { width: 100%; height: 100%; object-fit: cover; }
  .lux-spot-body { padding: 24px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }
  .lux-thumbs { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .lux-thumb { aspect-ratio: 4/3; overflow: hidden; border: 1px solid #4E4640; padding: 0; background: none; opacity: 0.55; cursor: pointer; }
  .lux-thumb[data-active="true"] { opacity: 1; border-color: var(--lux-gold); }
  .lux-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* 3. Form & FAQ */
  .lux-sec { padding: 80px 0; border-top: 1px solid #E5E7E9; }
  .lux-split { display: grid; grid-template-columns: 1fr; gap: 48px; align-items: start; }
  @media (min-width: 1024px) { .lux-split { grid-template-columns: 4fr 8fr; } }
  .lux-form-box { background: #FFF; border: 1px solid #E2DAD0; padding: 36px; }
  .lux-form-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
  @media (min-width: 640px) { .lux-form-grid { grid-template-columns: repeat(2, 1fr); } }
  .lux-label { display: block; font-size: 10.5px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--lux-muted); margin-bottom: 4px; }
  .lux-input, .lux-select, .lux-textarea { width: 100%; padding: 10px 0; border: 0; border-bottom: 1px solid #D5D8DC; background: transparent; font-family: inherit; font-size: 14.5px; color: var(--lux-ink); }
  .lux-input:focus, .lux-select:focus, .lux-textarea:focus { outline: none; border-bottom-color: var(--lux-ink); }
  .lux-faq-item { border-bottom: 1px solid #E5E7E9; }
  .lux-faq-item:first-child { border-top: 1px solid #E5E7E9; }
  .lux-faq-btn { width: 100%; padding: 22px 0; display: flex; justify-content: space-between; align-items: center; gap: 20px; background: none; border: 0; text-align: left; font-size: 18px; font-weight: 500; color: var(--lux-ink); cursor: pointer; }
  .lux-faq-a { max-height: 0; overflow: hidden; transition: max-height 300ms ease; color: var(--lux-muted); font-size: 14.5px; }
  .lux-faq-item[data-open="true"] .lux-faq-a { max-height: 320px; }

  /* 4. Obsidian Cropped Wordmark Endcap */
  .lux-endcap { background: var(--lux-obsidian); color: #FFF; padding-top: 32px; overflow: hidden; text-align: center; }
  .lux-endcap p { margin: 0 0 -0.14em; font-weight: 800; text-transform: lowercase; line-height: 0.74; letter-spacing: -0.06em; font-size: clamp(5.4rem, 23vw, 22rem); }

  @keyframes lux-settle { from { transform: scale(1.07); opacity: 0.78; } to { transform: scale(1); opacity: 1; } }
  @keyframes lux-word-rise { from { opacity: 0; transform: translate3d(0, 92%, 0); } to { opacity: 1; transform: translate3d(0, 14%, 0); } }
  @media (prefers-reduced-motion: reduce) { .lux-hero-media img, .lux-hero-word { animation: none !important; } }
{% endstyle %}

<div id="luxox-partner-{{ section.id }}">
  <section>
    <div class="lux-hero-media">
      {% if section.settings.hero_image != blank %}
        {{ section.settings.hero_image | image_url: width: 1800 | image_tag: alt: 'LUXOX outdoor terrace', loading: 'eager', fetchpriority: 'high' }}
      {% endif %}
      <div class="lux-hero-scrim"></div>
      <p class="lux-hero-side">Outdoor Furniture<br>Design, Supply &amp;<br>Partnerships</p>
      <p class="lux-bleed lux-hero-word">{{ section.settings.hero_word }}</p>
    </div>
    <div class="lux-manifesto">
      <h1>{{ section.settings.manifesto }}</h1>
      <div style="margin-top:32px;display:flex;flex-wrap:wrap;gap:14px;justify-content:center;">
        <a href="#lux-modular" class="lux-btn lux-btn-dark">Explore Opportunities &rarr;</a>
        <a href="#lux-enquiry" class="lux-btn lux-btn-outline">Become a Partner</a>
      </div>
    </div>
  </section>

  <section id="lux-modular" class="lux-modular">
    <div class="lux-mod-head">
      <h2>Partner freely with a <span style="color:#9E958C;">flexible business system</span></h2>
    </div>
    <div class="lux-mod-grid">
      <div class="lux-mod-cell">
        <p class="lux-mod-note" style="font-size:12.5px;color:#A89F96;margin:0;">Open for franchise partners, dealers, and regional distributors nationwide.</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;" role="tablist">
          <button type="button" class="lux-pill" role="tab" aria-selected="true" data-mod="0">FRANCHISE</button>
          <button type="button" class="lux-pill" role="tab" aria-selected="false" data-mod="1">INVESTMENT</button>
          <button type="button" class="lux-pill" role="tab" aria-selected="false" data-mod="2">DESIGNERS</button>
          <button type="button" class="lux-pill" role="tab" aria-selected="false" data-mod="3">OEM</button>
        </div>
      </div>
      <div class="lux-mod-cell" style="align-items:center;justify-content:center;">
        <div class="lux-spot-card" style="width:100%;max-width:540px;">
          <div class="lux-spot-media">
            {% if section.settings.franchise_image != blank %}<img id="lux-spot-img" src="{{ section.settings.franchise_image | image_url: width: 1100 }}" alt="LUXOX Partnership">{% endif %}
          </div>
          <div class="lux-spot-body">
            <div>
              <p id="lux-spot-eyebrow" style="font-size:10.5px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:var(--lux-bronze);margin:0 0 4px;">01 &middot; India Expansion</p>
              <h3 id="lux-spot-title" style="font-size:21px;font-weight:500;margin:0;">Grow with LUXOX across India.</h3>
            </div>
            <a href="#lux-enquiry" id="lux-spot-cta" data-lux-interest="Franchisee" style="font-size:11.5px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:var(--lux-ink);text-decoration:none;border-bottom:1px solid var(--lux-gold);">Enquire Franchise &nearr;</a>
          </div>
        </div>
      </div>
      <div class="lux-mod-cell">
        <div class="lux-thumbs">
          {% if section.settings.franchise_image != blank %}<button type="button" class="lux-thumb" data-mod="0" data-active="true"><img src="{{ section.settings.franchise_image | image_url: width: 320 }}" alt="Franchise"></button>{% endif %}
          {% if section.settings.investment_image != blank %}<button type="button" class="lux-thumb" data-mod="1" data-active="false"><img src="{{ section.settings.investment_image | image_url: width: 320 }}" alt="Investment"></button>{% endif %}
          {% if section.settings.architects_image != blank %}<button type="button" class="lux-thumb" data-mod="2" data-active="false"><img src="{{ section.settings.architects_image | image_url: width: 320 }}" alt="Designers"></button>{% endif %}
          {% if section.settings.oem_image != blank %}<button type="button" class="lux-thumb" data-mod="3" data-active="false"><img src="{{ section.settings.oem_image | image_url: width: 320 }}" alt="OEM"></button>{% endif %}
        </div>
        <p id="lux-mod-sub" style="font-size:12px;color:#A89F96;margin:0;">Outdoor, garden, patio &amp; wicker furniture.</p>
      </div>
    </div>
  </section>

  <section id="lux-enquiry" class="lux-sec" style="background:var(--lux-linen);">
    <div class="lux-wrap lux-split">
      <div>
        <p style="font-size:11px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:var(--lux-bronze);margin:0 0 10px;">Contact</p>
        <h2 style="font-size:clamp(1.9rem,3.1vw,2.75rem);font-weight:500;letter-spacing:-0.03em;margin:0 0 16px;">Let's Start a Conversation</h2>
        <p style="color:var(--lux-muted);margin:0 0 24px;">Tell us about your business and partnership interests. Our team will connect with you.</p>
        <p style="margin:0 0 28px;"><a href="mailto:{{ section.settings.partner_email }}" style="font-weight:600;color:var(--lux-ink);text-decoration:none;border-bottom:1px solid var(--lux-bronze);">{{ section.settings.partner_email }}</a></p>
        <a href="{{ section.settings.agreement_url }}" class="lux-btn lux-btn-dark" target="_blank" rel="noopener noreferrer">Download Partnership Agreement &nearr;</a>
      </div>
      <div class="lux-form-box">
        {% form 'contact', id: 'luxox-partnership-form' %}
          {% if form.posted_successfully? %}<p style="padding:14px;background:var(--lux-mist);margin-bottom:20px;">Thank you. Your partnership enquiry has been submitted.</p>{% endif %}
          {% if form.errors %}<div style="padding:14px;background:var(--lux-mist);margin-bottom:20px;">{{ form.errors | default_errors }}</div>{% endif %}
          <input type="hidden" name="contact[tags]" value="LUXOX Partnership Enquiry">
          <div class="lux-form-grid">
            <div><label class="lux-label" for="lux-f-name">Full Name *</label><input class="lux-input" id="lux-f-name" name="contact[Full Name]" type="text" required></div>
            <div><label class="lux-label" for="lux-f-company">Company / Business Name</label><input class="lux-input" id="lux-f-company" name="contact[Company / Business Name]" type="text"></div>
            <div><label class="lux-label" for="lux-f-phone">Phone Number *</label><input class="lux-input" id="lux-f-phone" name="contact[Phone]" type="tel" required></div>
            <div><label class="lux-label" for="lux-f-email">Email Address *</label><input class="lux-input" id="lux-f-email" name="contact[email]" type="email" required></div>
            <div><label class="lux-label" for="lux-f-city">City</label><input class="lux-input" id="lux-f-city" name="contact[City]" type="text"></div>
            <div><label class="lux-label" for="lux-f-state">State</label><input class="lux-input" id="lux-f-state" name="contact[State]" type="text"></div>
            <div>
              <label class="lux-label" for="lux-f-interest">Partnership Interest</label>
              <select class="lux-select" id="lux-f-interest" name="contact[Partnership Interest]">
                <option value="Franchisee">Franchisee</option>
                <option value="Dealer">Dealer</option>
                <option value="Distributor">Distributor</option>
                <option value="Investment">Investment</option>
                <option value="Architect / Designer">Architect / Designer</option>
                <option value="Freelancer">Freelancer</option>
                <option value="OEM Manufacturing">OEM Manufacturing</option>
              </select>
            </div>
            <div><label class="lux-label" for="lux-f-req">Estimated Business Requirements</label><input class="lux-input" id="lux-f-req" name="contact[Estimated Business Requirements]" type="text"></div>
            <div style="grid-column:1/-1;"><label class="lux-label" for="lux-f-msg">Message *</label><textarea class="lux-textarea" id="lux-f-msg" name="contact[body]" required rows="4"></textarea></div>
          </div>
          <div style="margin-top:28px;"><button type="submit" class="lux-btn lux-btn-dark">Submit Partnership Enquiry &nearr;</button></div>
        {% endform %}
      </div>
    </div>
  </section>

  <section id="lux-faq" class="lux-sec">
    <div class="lux-wrap" style="max-width:980px;">
      <h2 style="font-size:clamp(1.85rem,3vw,2.6rem);font-weight:500;letter-spacing:-0.03em;margin:0 0 36px;">Frequently Asked Questions</h2>
      {% assign faqs = "How can I become a LUXOX franchise partner?::Submit your business details through the enquiry form with Franchisee selected or email partner@luxox.com.||Can I become an authorised dealer or distributor?::Yes. We welcome dealers and distributors across India for our outdoor, garden, patio, and wicker furniture collections.||Does LUXOX work with architects and interior designers?::Yes. Collaborate with us for outdoor furniture supply, customised requirements, and special client designs.||Can companies purchase wicker raw materials?::Yes. We supply raw wicker, wicker cane, and plastic wicker.||Does LUXOX provide OEM manufacturing solutions?::Yes. We provide bulk outdoor wicker furniture production under your own brand name and designs.||How can I download the partnership agreement?::Use Download Partnership Agreement above or email partner@luxox.com to request the current copy.||How can I contact the partnership team?::Submit the enquiry form on this page or email partner@luxox.com directly." | split: "||" %}
      {% for faq in faqs %}
        {% assign pair = faq | split: "::" %}
        <div class="lux-faq-item" data-open="{% if forloop.first %}true{% else %}false{% endif %}">
          <button type="button" class="lux-faq-btn" aria-expanded="{% if forloop.first %}true{% else %}false{% endif %}">
            <span>{{ pair[0] }}</span><span class="lux-faq-sym">{% if forloop.first %}&minus;{% else %}+{% endif %}</span>
          </button>
          <div class="lux-faq-a"><p style="padding-bottom:22px;margin:0;">{{ pair[1] }}</p></div>
        </div>
      {% endfor %}
    </div>
  </section>

  <div class="lux-endcap" aria-hidden="true"><p>luxox</p></div>
</div>

<script>
  (function () {
    var root = document.getElementById('luxox-partner-{{ section.id }}');
    if (!root) return;
    var items = [
      { eyebrow: '01 · India Expansion', title: 'Grow with LUXOX across India.', sub: 'Outdoor, garden, patio & wicker furniture.', note: 'Open for franchise partners, dealers, and regional distributors nationwide.', cta: 'Enquire Franchise', interest: 'Franchisee', img: '{{ section.settings.franchise_image | image_url: width: 1100 }}' },
      { eyebrow: '02 · Strategic Ideas', title: 'Invest in ideas. Build new opportunities.', sub: 'Exploratory partnership dialogue.', note: 'Individuals and companies with fresh ideas and experience are invited to connect.', cta: 'Discuss Investment', interest: 'Investment', img: '{{ section.settings.investment_image | image_url: width: 1100 }}' },
      { eyebrow: '03 · Architects & Trade', title: 'Create beautiful spaces together.', sub: 'Custom designs & special client supply.', note: 'Collaborate with LUXOX for bespoke residential, villa, and hospitality projects.', cta: 'Become a Design Partner', interest: 'Architect / Designer', img: '{{ section.settings.architects_image | image_url: width: 1100 }}' },
      { eyebrow: '04 · Raw Materials & OEM', title: 'Your designs. Our manufacturing expertise.', sub: 'Raw wicker, cane & bulk brand production.', note: 'Supplying raw wicker, wicker cane, plastic wicker, and private-label manufacturing.', cta: 'Enquire OEM Solutions', interest: 'OEM Manufacturing', img: '{{ section.settings.oem_image | image_url: width: 1100 }}' }
    ];
    function selectMod(idx) {
      var d = items[idx]; if (!d) return;
      root.querySelectorAll('.lux-pill').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-mod') == idx ? 'true' : 'false'); });
      root.querySelectorAll('.lux-thumb').forEach(function (t) { t.setAttribute('data-active', t.getAttribute('data-mod') == idx ? 'true' : 'false'); });
      var img = root.querySelector('#lux-spot-img'); if (img && d.img) img.src = d.img;
      var e = root.querySelector('#lux-spot-eyebrow'); if (e) e.textContent = d.eyebrow;
      var ti = root.querySelector('#lux-spot-title'); if (ti) ti.textContent = d.title;
      var su = root.querySelector('#lux-mod-sub'); if (su) su.textContent = d.sub;
      var n = root.querySelector('.lux-mod-note'); if (n) n.textContent = d.note;
      var c = root.querySelector('#lux-spot-cta'); if (c) { c.textContent = d.cta + ' ↗'; c.setAttribute('data-lux-interest', d.interest); }
    }
    root.querySelectorAll('[data-mod]').forEach(function (el) { el.addEventListener('click', function () { selectMod(Number(el.getAttribute('data-mod'))); }); });
    root.querySelectorAll('[data-lux-interest]').forEach(function (a) { a.addEventListener('click', function () { var s = root.querySelector('#lux-f-interest'); if (s) s.value = a.getAttribute('data-lux-interest'); }); });
    root.querySelectorAll('.lux-faq-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.lux-faq-item');
        var open = item.getAttribute('data-open') === 'true';
        root.querySelectorAll('.lux-faq-item').forEach(function (o) { o.setAttribute('data-open', 'false'); o.querySelector('.lux-faq-sym').textContent = '+'; o.querySelector('.lux-faq-btn').setAttribute('aria-expanded', 'false'); });
        if (!open) { item.setAttribute('data-open', 'true'); item.querySelector('.lux-faq-sym').textContent = '−'; btn.setAttribute('aria-expanded', 'true'); }
      });
    });
  })();
</script>

{% schema %}
{
  "name": "LUXOX Partnerships",
  "tag": "div",
  "class": "section",
  "settings": [
    { "type": "text", "id": "hero_word", "label": "Hero Giant Word", "default": "exclusive" },
    { "type": "textarea", "id": "manifesto", "label": "Hero Statement", "default": "Build your business with a trusted outdoor furniture brand, blending timeless design with modern craftsmanship. This is LUXOX." },
    { "type": "image_picker", "id": "hero_image", "label": "Hero Full-Bleed Image" },
    { "type": "image_picker", "id": "franchise_image", "label": "Franchise Showroom Image" },
    { "type": "image_picker", "id": "investment_image", "label": "Investment Resort Image" },
    { "type": "image_picker", "id": "architects_image", "label": "Architects Pavilion Image" },
    { "type": "image_picker", "id": "oem_image", "label": "OEM Craftsmanship Image" },
    { "type": "image_picker", "id": "materials_image", "label": "Raw Wicker & Materials Image" },
    { "type": "url", "id": "agreement_url", "label": "Partnership Agreement Download URL" },
    { "type": "text", "id": "partner_email", "label": "Partnership Email", "default": "partner@luxox.com" },
    { "type": "color", "id": "bg_espresso", "label": "Dark Espresso Band", "default": "#2F2A26" },
    { "type": "color", "id": "text_primary", "label": "Primary Text", "default": "#111214" },
    { "type": "color", "id": "accent_gold", "label": "Champagne Gold Accent", "default": "#B99A62" },
    { "type": "color", "id": "accent_bronze", "label": "Logo Bronze Accent", "default": "#8E693D" }
  ],
  "presets": [{ "name": "LUXOX Partnerships" }]
}
{% endschema %}
`;

export const DAWN_INSTALL_STEPS = [
  {
    step: '01',
    title: 'Create the Liquid section file',
    detail:
      'In Shopify Admin, open Online Store → Themes → Edit code. Under Sections, click Add a new section, name it luxox-partnership.liquid, and paste the full Liquid code.',
  },
  {
    step: '02',
    title: 'Create a dedicated page template',
    detail:
      'Under Templates, create page.luxox-partnerships.json and include only the "luxox-partnership" section so your existing Dawn header and footer remain untouched.',
  },
  {
    step: '03',
    title: 'Assign images & agreement URL in Theme Editor',
    detail:
      'Open Customize → Pages → your partnership page. Upload your 6 photography assets via image_picker and set the Partnership Agreement Download URL to your existing Shopify Files PDF link.',
  },
  {
    step: '04',
    title: 'Verify native Shopify form notifications',
    detail:
      'The enquiry form uses Shopify’s native {% form \'contact\' %} tag, routing real submissions straight to your store’s configured contact email without third-party scripts or fake confirmations.',
  },
] as const;
