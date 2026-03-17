<?php
$active = 'settings';
ob_start(); ?>
<div class="page-wrap">

<div class="page-title">Paramètres</div>
<div class="page-sub">Configuration de votre compte Noralsy</div>

<div class="form-card">
    <div class="form-group">
        <label>Nom complet</label>
        <input type="text" value="Denis Frédéric">
    </div>
    <div class="form-group">
        <label>Email</label>
        <input type="email" value="denis@example.com">
    </div>

    <div class="section-title">Préférences</div>

    <div class="toggle-row">
        <span>Alertes incidents interphone</span>
        <input type="checkbox" checked>
    </div>
    <div class="toggle-row">
        <span>Notifications perte de connexion 4G</span>
        <input type="checkbox" checked>
    </div>
    <div class="toggle-row">
        <span>Rapport hebdomadaire par email</span>
        <input type="checkbox">
    </div>

    <button class="btn">Sauvegarder</button>
</div>

</div>
<?php
$content = ob_get_clean();
include __DIR__ . '/../includes/layout.php';
