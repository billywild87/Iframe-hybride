<?php
$active = 'stats';
ob_start(); ?>
<div class="page-wrap">

<div class="page-title">Statistiques</div>
<div class="page-sub">Activité du parc d'interphones — mois en cours</div>

<div class="cards">
    <div class="card"><div class="label">Appels entrants</div><div class="value">3<span>,</span>847</div></div>
    <div class="card"><div class="label">Badges RFID actifs</div><div class="value">1<span>,</span>204</div></div>
    <div class="card"><div class="label">Connexions 4G</div><div class="value">98<span>%</span></div></div>
    <div class="card"><div class="label">Incidents signalés</div><div class="value">7</div></div>
</div>

<div class="chart-placeholder">
    <div class="chart-title">Appels par jour (cette semaine)</div>
    <?php
    $data = [['Lun', 72], ['Mar', 88], ['Mer', 65], ['Jeu', 91], ['Ven', 78], ['Sam', 40], ['Dim', 25]];
    foreach ($data as [$day, $val]) {
        echo "<div class='bar-row'>
            <span class='day'>$day</span>
            <div class='bar' style='width:{$val}%'></div>
            <span>$val</span>
        </div>";
    }
    ?>
</div>

</div>
<?php
$content = ob_get_clean();
include __DIR__ . '/../includes/layout.php';
