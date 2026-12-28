// Menu mobile
const bouton = document.querySelector('.menu-bouton');
const menu = document.getElementById('menu');
function basculerMenu(ouvert) {
    menu.classList.toggle('ouvert', ouvert);
    bouton.setAttribute('aria-expanded', ouvert);
    bouton.textContent = ouvert ? 'Fermer' : 'Menu';
}
bouton.addEventListener('click', () => basculerMenu(!menu.classList.contains('ouvert')));
menu.addEventListener('click', e => { if (e.target.closest('a')) basculerMenu(false); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('ouvert')) { basculerMenu(false); bouton.focus(); }
});

// Compétences : une année à la fois, pilotée par l'adresse (#annee2, #realiser…)
const annees = [...document.querySelectorAll('.annee')];
if (annees.length) {
    const afficher = () => {
        const cible = document.getElementById(location.hash.slice(1));
        const active = cible?.closest('.annee') || annees[0];
        annees.forEach(a => { a.hidden = a !== active; });
        document.querySelectorAll('.annees a').forEach(lien => {
            if (lien.hash === '#' + active.id) lien.setAttribute('aria-current', 'true');
            else lien.removeAttribute('aria-current');
        });
        // Un lien vers une compétence doit l'amener à l'écran ; un onglet ne déplace pas la page
        if (cible && cible !== active) cible.scrollIntoView();
    };
    document.querySelectorAll('.annees a').forEach(lien => lien.addEventListener('click', e => {
        e.preventDefault();
        history.pushState(null, '', lien.hash);
        afficher();
    }));
    window.addEventListener('hashchange', afficher);
    window.addEventListener('popstate', afficher);
    afficher();
}

// Sommaire : repère de la section en cours de lecture
const liens = [...document.querySelectorAll('.sommaire a')];
if (liens.length) {
    const titres = liens.map(l => document.getElementById(l.hash.slice(1)));
    const reperer = () => {
        const enBas = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
        let i = enBas ? titres.length - 1 : titres.findLastIndex(t => t.getBoundingClientRect().top < 160);
        liens.forEach((l, n) => l.classList.toggle('ici', n === Math.max(i, 0)));
    };
    window.addEventListener('scroll', reperer, { passive: true });
    reperer();
}

// Agrandissement des captures
const captures = document.querySelectorAll('.agrandir');
if (captures.length) {
    const boite = document.createElement('dialog');
    boite.setAttribute('aria-label', 'Capture agrandie');
    boite.innerHTML = '<img alt=""><p></p><button type="button" class="bouton">Fermer</button>';
    document.body.append(boite);
    boite.addEventListener('click', e => { if (e.target === boite || e.target.closest('button')) boite.close(); });
    captures.forEach(lien => lien.addEventListener('click', e => {
        e.preventDefault();
        const image = boite.querySelector('img');
        image.src = lien.href;
        image.alt = lien.querySelector('img').alt;
        boite.querySelector('p').textContent = lien.nextElementSibling.textContent;
        boite.showModal();
    }));
}
