<?php require_once __DIR__ . '/../config.php'; ?>
<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Noralsy — Parc Interphones</title>
    <link rel="stylesheet" href="/assets/css/layout.css">
    <link rel="stylesheet" href="/assets/css/pages.css">
    <link rel="stylesheet" href="/assets/css/modal.css">
    <link rel="stylesheet" href="/assets/css/drawer.css">
</head>

<body>

    <header>
        <div class="header-left">
            <div class="logo"><img src="https://www.baticonnect.com/images/homepage-logo.png" alt="Logo"></div>
            <div class="header-divider"></div>
            <span class="header-env">Parc Interphones</span>
        </div>
        <div class="header-right">
            <div class="header-badge">
                <span class="badge-dot"></span>
                Tous les systèmes opérationnels
            </div>
            <iframe
                src="<?= REACT_BASE ?>/me/chip"
                title="User chip"
                scrolling="no"
                allowtransparency="true"
                style="width:180px;height:44px;border:none;background:transparent;display:block;"
            ></iframe>
        </div>
    </header>

    <div class="wrapper">

        <sidebar>
            <div class="section-label">Navigation</div>
            <a data-url="/" data-src="/" <?= $active === 'dashboard' ? 'class="active"' : '' ?>>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
                Dashboard
            </a>
            <a data-url="/pages/stats.php" data-src="/stats.php" <?= $active === 'stats' ? 'class="active"' : '' ?>>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
                Statistiques
            </a>
            <a data-url="/pages/users.php" data-src="/users.php" <?= $active === 'users' ? 'class="active"' : '' ?>>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                Utilisateurs
            </a>
            <div class="section-label">Compte</div>
            <a data-url="/pages/settings.php" data-src="/settings.php" <?= $active === 'settings' ? 'class="active"' : '' ?>>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                Paramètres
            </a>
        </sidebar>

        <main>
            <?= $content ?? '' ?>
        </main>

    </div>

    <script>
      window.REACT_BASE   = '<?= REACT_BASE ?>';
      window.REACT_ORIGIN = <?= IS_PROD_BUILD ? 'window.location.origin' : "'http://localhost:5173'" ?>;
    </script>
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="/assets/js/app.js"></script>

    <div id="drawer-overlay">
        <div id="drawer">
            <iframe id="drawer-iframe" title="Drawer" style="display:none;width:100%;height:100%;border:none;"></iframe>
            <div id="drawer-content"></div>
        </div>
    </div>

    <div id="overlay">
        <div id="modal-wrapper">
            <iframe id="modal-iframe" title="Modal" />
        </div>
    </div>

</body>

</html>