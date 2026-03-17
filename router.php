<?php

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// En prod, sert le build React sous /app/
// Fichiers statiques servis directement, routes SPA → index.html
if (file_exists(__DIR__ . '/app/index.html') && str_starts_with($uri, '/app')) {
    $file = __DIR__ . $uri;
    if (is_file($file)) {
        return false; // PHP built-in server sert le fichier statique
    }
    header('Content-Type: text/html; charset=utf-8');
    readfile(__DIR__ . '/app/index.html');
    return true;
}

$routes = [
    '/stats.php'    => '/pages/stats.php',
    '/users.php'    => '/pages/users.php',
    '/user.php'     => '/pages/user.php',
    '/settings.php' => '/pages/settings.php',
];

if (isset($routes[$uri])) {
    require __DIR__ . $routes[$uri];
    return true;
}

return false;
