<?php
require_once __DIR__ . '/../config.php';
$active = 'users';
ob_start(); ?>
<iframe src="<?= REACT_BASE ?>/users"></iframe>
<?php
$content = ob_get_clean();
include __DIR__ . '/../includes/layout.php';
