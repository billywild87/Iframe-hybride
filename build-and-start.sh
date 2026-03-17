#!/bin/bash

echo "Build de l'app React..."
cd iframe-project && npm run build
if [ $? -ne 0 ]; then
  echo "Erreur lors du build, arrêt."
  exit 1
fi
cd ..

echo "Démarrage du serveur PHP sur http://localhost:8000..."
php -S localhost:8000 router.php &
PHP_PID=$!

trap "kill $PHP_PID" EXIT

echo "Prêt → http://localhost:8000"
wait
