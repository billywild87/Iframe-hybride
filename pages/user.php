<?php
require_once __DIR__ . '/../config.php';
$active = 'users';
$id = intval($_GET['id'] ?? 0);
ob_start(); ?>
<iframe src="<?= REACT_BASE ?>/users/<?= $id ?>"></iframe>
<?php
$content = ob_get_clean();
include __DIR__ . '/../includes/layout.php';
