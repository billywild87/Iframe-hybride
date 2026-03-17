#!/bin/bash

echo "Démarrage du serveur PHP sur http://localhost:8000..."
php -S localhost:8000 router.php &
PHP_PID=$!

echo "Démarrage de l'app React sur http://localhost:5173..."
cd iframe-project && npm run dev &
VITE_PID=$!

trap "kill $PHP_PID $VITE_PID" EXIT

wait
