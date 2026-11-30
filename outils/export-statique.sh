#!/bin/bash
# =========================================================
#  Crée une copie HTML statique du site dans le dossier _site/
#  (utilisée seulement pour l'aperçu en ligne sur GitHub Pages,
#   qui ne sait pas exécuter le PHP).
#  Le vrai site, c'est la version PHP : à lancer avec XAMPP ou php -S.
# =========================================================
set -e
rm -rf _site && mkdir _site
php -S localhost:8123 >/dev/null 2>&1 &
SERVEUR=$!
sleep 2

URL="http://localhost:8123/index.php"
for page in accueil profil parcours competences projets veille contact; do
    curl -s "$URL?page=$page" > "_site/$page.html"
done
for id in $(php -r 'require "models/PortfolioModel.php"; foreach ((new PortfolioModel())->getProjets() as $p) echo $p["id"], " ";'); do
    curl -s "$URL?page=projet&id=$id" > "_site/projet-$id.html"
done
curl -s "$URL?page=inconnue" > _site/404.html
kill $SERVEUR

cp _site/accueil.html _site/index.html
cp -r assets _site/
touch _site/.nojekyll

# Les liens PHP deviennent des liens vers les fichiers .html
EMAIL=$(php -r 'require "models/PortfolioModel.php"; echo (new PortfolioModel())->getIdentite()["email"];')
sed -i \
    -e 's#index\.php?page=projet&\(amp;\)\{0,1\}id=\([a-z0-9-]*\)#projet-\2.html#g' \
    -e 's#index\.php?page=\([a-z]*\)#\1.html#g' \
    -e 's#href="index\.php"#href="index.html"#g' \
    -e "s#method=\"post\" action=\"contact.html\"#method=\"post\" action=\"mailto:$EMAIL\" enctype=\"text/plain\"#" \
    _site/*.html
echo "Export terminé : $(ls _site/*.html | wc -l) pages"
