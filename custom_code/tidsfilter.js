/* Släktkartans lagerknappar och årsfilter. Laddas efter qgis2web.js. */
(function () {
    'use strict';

    if (document.getElementById('slakt-tidsfilter')) return;
    if (typeof lyr_slaktkartasara_fodelseplatser_3 === 'undefined' ||
        typeof lyr_slaktkartayngve_fodelseplatser_4 === 'undefined') {
        console.warn('Tidsfiltret hittar inte födelseplatslagren.');
        return;
    }

    const groups = [
        { name: 'Saras anor', color: '#b8415b', layer: lyr_slaktkartasara_fodelseplatser_3 },
        { name: 'Yngves anor', color: '#365ca9', layer: lyr_slaktkartayngve_fodelseplatser_4 }
    ];
    for (const group of groups) {
        const cluster = group.layer.getSource();
        group.source = cluster && typeof cluster.getSource === 'function' && cluster.getSource();
        if (!group.source || typeof group.source.getFeatures !== 'function') {
            console.warn('Tidsfiltret hittar inte punktkällan för ' + group.name + '.');
            return;
        }
        group.all = group.source.getFeatures().slice();
        group.shown = group.all;
    }

    const style = document.createElement('style');
    style.textContent = [
        '#slakt-tidsfilter{position:fixed;z-index:100;left:50%;bottom:42px;transform:translateX(-50%);',
        'width:max-content;max-width:calc(100% - 24px);box-sizing:border-box;padding:9px 12px;',
        'background:#fff;color:#222;border:1px solid #d5d9db;border-radius:10px;',
        'box-shadow:0 2px 8px #0003;font:14px/1.35 system-ui,sans-serif;}',
        '@supports (bottom:env(safe-area-inset-bottom)){#slakt-tidsfilter{bottom:calc(42px + env(safe-area-inset-bottom));}}',
        '@media (min-width:650px) and (pointer:fine){#slakt-tidsfilter{left:20px;bottom:20px;transform:none;}}',
        '#slakt-tidsfilter .slakt-grenar{display:flex;justify-content:center;gap:8px;margin-bottom:6px;}',
        '#slakt-tidsfilter button{border:2px solid var(--grenfarg);border-radius:7px;min-height:36px;',
        'padding:4px 9px;background:#fff;color:#222;font:inherit;cursor:pointer;}',
        '#slakt-tidsfilter button[aria-pressed="true"]{background:var(--grenfarg);color:#fff;}',
        '#slakt-tidsfilter button[aria-pressed="false"]{border-style:dashed;}',
        '#slakt-tidsfilter label{display:flex;align-items:center;gap:6px;min-height:26px;}',
        '#slakt-tidsfilter .slakt-ar{display:flex;align-items:center;gap:8px;}',
        '#slakt-tidsfilter input[type="range"]{flex:1;width:100%;min-width:0;margin:0;}',
        '#slakt-tidsfilter output{font-variant-numeric:tabular-nums;min-width:4ch;text-align:right;}',
        '#slakt-tidsfilter [role="status"]:empty{display:none;}'
    ].join('');
    document.head.appendChild(style);

    const panel = document.createElement('section');
    panel.id = 'slakt-tidsfilter';
    panel.setAttribute('aria-label', 'Släktkartans filter');
    panel.innerHTML =
        '<div class="slakt-grenar"></div>' +
        '<label><input id="slakt-ar-aktivt" type="checkbox" disabled> ' +
        'Födelseplatser för anor som levde år</label>' +
        '<div class="slakt-ar"><input id="slakt-ar-val" type="range" min="1850" max="1850" step="1" ' +
        'value="1850" aria-label="Välj år" disabled><output for="slakt-ar-val">1850</output></div>' +
        '<div role="status"></div>';
    document.body.appendChild(panel);

    const buttons = panel.querySelector('.slakt-grenar');
    const enabled = panel.querySelector('#slakt-ar-aktivt');
    const slider = panel.querySelector('#slakt-ar-val');
    const yearLabel = panel.querySelector('output');
    const status = panel.querySelector('[role="status"]');

    function closePopup() {
        const popup = document.getElementById('popup');
        const close = document.getElementById('popup-closer');
        if (popup && close && popup.style.display === 'block') close.click();
    }

    for (const group of groups) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = group.name;
        button.style.setProperty('--grenfarg', group.color);
        const sync = () => button.setAttribute('aria-pressed', String(group.layer.getVisible()));
        group.layer.setVisible(true);
        sync();
        group.layer.on('change:visible', sync);
        button.addEventListener('click', () => {
            group.layer.setVisible(!group.layer.getVisible());
            closePopup();
        });
        buttons.appendChild(button);
    }

    function getYear(value) {
        if (value == null || !/^[1-9]\d{3}$/.test(String(value).trim())) return null;
        return Number(value);
    }

    function applyFilter() {
        const year = Number(slider.value);
        slider.disabled = !enabled.checked;
        yearLabel.textContent = String(year);
        closePopup();
        for (const group of groups) {
            const next = enabled.checked
                ? group.lives.filter(person => person.born <= year && person.died >= year)
                    .map(person => person.feature)
                : group.all;
            if (next.length === group.shown.length &&
                next.every((feature, index) => feature === group.shown[index])) continue;
            group.source.clear(true);
            group.source.addFeatures(next);
            group.shown = next;
        }
    }

    fetch('./layers/dodsar.json')
        .then(response => {
            if (!response.ok) throw new Error('HTTP ' + response.status);
            return response.json();
        })
        .then(deaths => {
            if (!deaths || typeof deaths !== 'object' || Array.isArray(deaths)) {
                throw new Error('Oväntat format på dödsåren.');
            }
            const bounds = [];
            for (const group of groups) {
                group.lives = [];
                for (const feature of group.all) {
                    if (!feature.getGeometry()) continue;
                    const id = String(feature.get('Ana_ID') || '').trim();
                    const born = getYear(feature.get('År'));
                    const died = getYear(deaths[id]);
                    if (born === null || died === null || died < born) continue;
                    group.lives.push({ feature, born, died });
                    bounds.push(born, died);
                }
            }
            if (!bounds.length) throw new Error('Inga matchande levnadsår för kartpunkterna.');
            const first = Math.min(...bounds);
            const last = Math.max(...bounds);
            slider.min = String(first);
            slider.max = String(last);
            slider.value = String(Math.max(first, Math.min(last, 1850)));
            yearLabel.textContent = slider.value;
            enabled.checked = false;
            enabled.disabled = false;
            enabled.addEventListener('change', applyFilter);
            slider.addEventListener('input', applyFilter);
        })
        .catch(error => {
            status.textContent = 'Årsfiltret kunde inte laddas.';
            console.warn('Tidsfilter:', error);
        });
})();
