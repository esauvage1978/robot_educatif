<?php
declare(strict_types=1);

/**
 * Compteur de vues par page (SQLite local, sans cookies ni PII).
 * POST : enregistre une vue · GET action=get : lecture · GET action=summary : tableau de bord.
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('X-Robots-Tag: noindex, nofollow');

const MAX_PATH_LEN = 300;

/** @var list<string> */
const IGNORED_PREFIXES = [
	'/stats-articles-interne/',
	'/api/',
	'/go/',
	'/pagefind/',
	'/404/',
];

/** @var list<string> */
const BOT_UA_FRAGMENTS = [
	'googlebot',
	'bingbot',
	'slurp',
	'duckduckbot',
	'baiduspider',
	'yandex',
	'ahrefs',
	'semrush',
	'mj12bot',
	'dotbot',
	'bytespider',
	'gptbot',
	'claudebot',
	'anthropic',
	'petalbot',
	'applebot',
	'facebookexternalhit',
	'twitterbot',
	'linkedinbot',
	'whatsapp',
	'telegrambot',
	'curl',
	'wget',
	'python',
	'scrapy',
	'lighthouse',
	'pagespeed',
	'headlesschrome',
	'phantomjs',
	'uptime',
	'monitor',
	'check_http',
];

function respond(int $code, array $payload): void
{
	http_response_code($code);
	echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
	exit;
}

function utcToday(): string
{
	return gmdate('Y-m-d');
}

function isBotUserAgent(): bool
{
	$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
	if ($ua === '') {
		return true;
	}
	$lower = strtolower($ua);
	foreach (BOT_UA_FRAGMENTS as $frag) {
		if (str_contains($lower, $frag)) {
			return true;
		}
	}
	return false;
}

function normalizePath(string $raw): ?string
{
	$path = $raw;
	if (str_contains($path, '?')) {
		$path = explode('?', $path, 2)[0];
	}
	if (str_contains($path, '#')) {
		$path = explode('#', $path, 2)[0];
	}
	$path = trim($path);
	if ($path === '') {
		$path = '/';
	}
	if ($path[0] !== '/') {
		$path = '/' . $path;
	}
	if (strlen($path) > MAX_PATH_LEN) {
		return null;
	}
	if (str_contains($path, '..')) {
		return null;
	}
	if (preg_match('/[\x00-\x1F\x7F]/', $path) === 1) {
		return null;
	}
	if ($path !== '/') {
		$path = rtrim($path, '/') . '/';
	}
	return $path;
}

function isIgnoredPath(string $path): bool
{
	foreach (IGNORED_PREFIXES as $prefix) {
		if (str_starts_with($path, $prefix)) {
			return true;
		}
	}
	if ($path === '/404/' || $path === '/404') {
		return true;
	}
	return false;
}

function sqlitePath(): string
{
	$docRoot = $_SERVER['DOCUMENT_ROOT'] ?? '';
	if ($docRoot !== '' && is_dir(dirname($docRoot))) {
		$dir = dirname($docRoot) . '/robot-educatif-data';
		if (!is_dir($dir)) {
			@mkdir($dir, 0750, true);
		}
		if (is_dir($dir) && is_writable($dir)) {
			return $dir . '/visits.sqlite';
		}
	}
	$dataDir = __DIR__ . '/.data';
	if (!is_dir($dataDir)) {
		@mkdir($dataDir, 0750, true);
		$ht = $dataDir . '/.htaccess';
		if (!is_file($ht)) {
			@file_put_contents($ht, "Require all denied\nDeny from all\n");
		}
	}
	return $dataDir . '/visits.sqlite';
}

function openDb(): PDO
{
	$file = sqlitePath();
	$pdo = new PDO('sqlite:' . $file, null, null, [
		PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
		PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
	]);
	$pdo->exec('PRAGMA journal_mode=WAL;');
	$pdo->exec('PRAGMA busy_timeout=5000;');
	$pdo->exec(
		'CREATE TABLE IF NOT EXISTS page_views (
			path TEXT PRIMARY KEY,
			views INTEGER NOT NULL DEFAULT 0,
			updated_at TEXT NOT NULL
		)',
	);
	$pdo->exec(
		'CREATE TABLE IF NOT EXISTS page_views_daily (
			path TEXT NOT NULL,
			day TEXT NOT NULL,
			views INTEGER NOT NULL DEFAULT 0,
			PRIMARY KEY (path, day)
		)',
	);
	return $pdo;
}

function getViews(PDO $pdo, string $path): int
{
	$st = $pdo->prepare('SELECT views FROM page_views WHERE path = ?');
	$st->execute([$path]);
	$row = $st->fetch();
	if (!$row) {
		return 0;
	}
	return (int) $row['views'];
}

function incrementViews(PDO $pdo, string $path): int
{
	$now = gmdate('c');
	$day = utcToday();
	$pdo->beginTransaction();
	try {
		$pdo->prepare(
			'INSERT INTO page_views (path, views, updated_at) VALUES (?, 1, ?)
			ON CONFLICT(path) DO UPDATE SET views = views + 1, updated_at = excluded.updated_at',
		)->execute([$path, $now]);
		$pdo->prepare(
			'INSERT INTO page_views_daily (path, day, views) VALUES (?, ?, 1)
			ON CONFLICT(path, day) DO UPDATE SET views = views + 1',
		)->execute([$path, $day]);
		$pdo->commit();
	} catch (Throwable $e) {
		$pdo->rollBack();
		throw $e;
	}
	return getViews($pdo, $path);
}

function readPathFromRequest(): ?string
{
	if ($_SERVER['REQUEST_METHOD'] === 'POST') {
		$ctype = $_SERVER['CONTENT_TYPE'] ?? $_SERVER['HTTP_CONTENT_TYPE'] ?? '';
		if (str_contains(strtolower($ctype), 'application/json')) {
			$raw = file_get_contents('php://input');
			if ($raw !== false && $raw !== '') {
				$data = json_decode($raw, true);
				if (is_array($data) && isset($data['path'])) {
					return normalizePath((string) $data['path']);
				}
			}
		}
		if (isset($_POST['path'])) {
			return normalizePath((string) $_POST['path']);
		}
		return null;
	}
	if (isset($_GET['path'])) {
		return normalizePath((string) $_GET['path']);
	}
	return null;
}

function handleSummary(PDO $pdo): void
{
	$total = (int) $pdo->query('SELECT COALESCE(SUM(views), 0) FROM page_views')->fetchColumn();
	$pageCount = (int) $pdo->query('SELECT COUNT(*) FROM page_views')->fetchColumn();

	$today = utcToday();
	$day7 = gmdate('Y-m-d', strtotime('-6 days UTC'));
	$day30 = gmdate('Y-m-d', strtotime('-29 days UTC'));

	$st7 = $pdo->prepare('SELECT COALESCE(SUM(views), 0) FROM page_views_daily WHERE day >= ? AND day <= ?');
	$st7->execute([$day7, $today]);
	$views7d = (int) $st7->fetchColumn();

	$st30 = $pdo->prepare('SELECT COALESCE(SUM(views), 0) FROM page_views_daily WHERE day >= ? AND day <= ?');
	$st30->execute([$day30, $today]);
	$views30d = (int) $st30->fetchColumn();

	$rows = $pdo->query(
		'SELECT path, views, updated_at FROM page_views ORDER BY views DESC',
	)->fetchAll();

	$daily7 = [];
	$stD7 = $pdo->prepare(
		'SELECT path, COALESCE(SUM(views), 0) AS v FROM page_views_daily WHERE day >= ? AND day <= ? GROUP BY path',
	);
	$stD7->execute([$day7, $today]);
	foreach ($stD7->fetchAll() as $r) {
		$daily7[$r['path']] = (int) $r['v'];
	}

	$daily30 = [];
	$stD30 = $pdo->prepare(
		'SELECT path, COALESCE(SUM(views), 0) AS v FROM page_views_daily WHERE day >= ? AND day <= ? GROUP BY path',
	);
	$stD30->execute([$day30, $today]);
	foreach ($stD30->fetchAll() as $r) {
		$daily30[$r['path']] = (int) $r['v'];
	}

	$pages = [];
	foreach ($rows as $row) {
		$p = $row['path'];
		$pages[] = [
			'path' => $p,
			'views' => (int) $row['views'],
			'views_7d' => $daily7[$p] ?? 0,
			'views_30d' => $daily30[$p] ?? 0,
			'updated_at' => $row['updated_at'],
		];
	}

	respond(200, [
		'ok' => true,
		'total_views' => $total,
		'views_7d' => $views7d,
		'views_30d' => $views30d,
		'page_count' => $pageCount,
		'pages' => $pages,
	]);
}

try {
	$pdo = openDb();
	$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

	if ($method === 'GET' && ($_GET['action'] ?? '') === 'summary') {
		handleSummary($pdo);
	}

	if ($method === 'GET' && ($_GET['action'] ?? '') === 'get') {
		$path = readPathFromRequest();
		if ($path === null) {
			respond(400, ['ok' => false, 'error' => 'invalid_path']);
		}
		if (isIgnoredPath($path)) {
			respond(200, ['ok' => true, 'path' => $path, 'views' => 0]);
		}
		respond(200, ['ok' => true, 'path' => $path, 'views' => getViews($pdo, $path)]);
	}

	if ($method === 'POST') {
		$path = readPathFromRequest();
		if ($path === null) {
			respond(400, ['ok' => false, 'error' => 'invalid_path']);
		}
		if (isIgnoredPath($path)) {
			respond(200, ['ok' => true, 'path' => $path, 'views' => getViews($pdo, $path)]);
		}
		$views = getViews($pdo, $path);
		if (!isBotUserAgent()) {
			$views = incrementViews($pdo, $path);
		}
		respond(200, ['ok' => true, 'path' => $path, 'views' => $views]);
	}

	respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
} catch (Throwable $e) {
	respond(500, ['ok' => false, 'error' => 'server_error']);
}