<?php

$_mode = require __DIR__ . '/mode.php';

$_isProd = match($_mode) {
    'prod'  => true,
    'dev'   => false,
    default => file_exists(__DIR__ . '/app/index.html'),
};

define('IS_PROD_BUILD', $_isProd);

// Base URL de l'app React
// - dev  : http://localhost:5173  (serveur Vite séparé)
// - prod : /app                   (servi par PHP, même origine)
define('REACT_BASE', IS_PROD_BUILD ? '/app' : 'http://localhost:5173');
