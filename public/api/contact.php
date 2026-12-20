<?php
declare(strict_types=1);

/**
 * Contact form handler for keithgoode.com / staging.keithgoode.com.
 * Validates inputs, blocks automated bot submissions (honeypot, time-trap,
 * Origin check, and per-IP rate limiting), and sends a formatted email.
 */

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

const RECIPIENT_EMAIL = 'keithlgoode@gmail.com';
const FROM_EMAIL = 'noreply@keithgoode.com';
const ALLOWED_HOSTS = ['keithgoode.com', 'www.keithgoode.com', 'staging.keithgoode.com'];
const MIN_FILL_SECONDS = 3;
const MAX_MESSAGE_CHARS = 250;
const RATE_WINDOW_SHORT = 900;    // 15 minutes
const RATE_MAX_SHORT = 3;         // max 3 submissions per 15 min per IP
const RATE_WINDOW_DAY = 86400;    // 24 hours
const RATE_MAX_DAY = 10;          // max 10 submissions per 24 hr per IP

function respond(int $status, bool $ok, string $message): never {
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'Method not allowed.');
}

// 1. Origin / Referer verification (blocks cross-site bot posts)
$origin = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    if (!in_array($originHost, ALLOWED_HOSTS, true)) {
        respond(403, false, 'Invalid request origin.');
    }
}

// 2. Parse JSON or form-encoded payload
$contentType = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
if (str_contains($contentType, 'application/json')) {
    $raw = file_get_contents('php://input');
    $data = is_string($raw) ? json_decode($raw, true) : null;
    if (!is_array($data)) {
        respond(400, false, 'Invalid form submission.');
    }
} else {
    $data = $_POST;
}

// 3. Honeypot check (bots fill hidden fields; return generic 200 so bots don't retry)
$honeypot = trim((string) ($data['website'] ?? ''));
if ($honeypot !== '') {
    respond(200, true, 'Thank you. Your message has been sent.');
}

// 4. Time-trap check (reject instant automated submissions < 3 seconds)
$renderedAt = (int) ($data['renderedAt'] ?? 0);
$nowMs = (int) round(microtime(true) * 1000);
if ($renderedAt > 0 && ($nowMs - $renderedAt) < (MIN_FILL_SECONDS * 1000)) {
    respond(429, false, 'Please take a moment to review your message before submitting.');
}

// 5. Per-IP rate limiting (file-backed in temp directory)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/kg_contact_rl_' . hash('sha256', $ip) . '.json';
$now = time();
$timestamps = [];

$fp = @fopen($rateFile, 'c+');
if ($fp !== false && flock($fp, LOCK_EX)) {
    $contents = stream_get_contents($fp);
    $decoded = is_string($contents) && $contents !== '' ? json_decode($contents, true) : [];
    if (is_array($decoded)) {
        $timestamps = array_values(array_filter(
            $decoded,
            static fn($ts): bool => is_int($ts) && ($now - $ts) < RATE_WINDOW_DAY
        ));
    }

    $recentShort = array_filter(
        $timestamps,
        static fn($ts): bool => ($now - $ts) < RATE_WINDOW_SHORT
    );

    if (count($recentShort) >= RATE_MAX_SHORT || count($timestamps) >= RATE_MAX_DAY) {
        flock($fp, LOCK_UN);
        fclose($fp);
        respond(429, false, 'Too many submissions from your connection. Please try again later.');
    }
}

// 6. Validate and sanitize fields
$cleanLine = static function (string $value): string {
    return trim(preg_replace('/[\r\n]+/', ' ', $value) ?? '');
};

$name = $cleanLine((string) ($data['name'] ?? ''));
$company = $cleanLine((string) ($data['company'] ?? ''));
$email = $cleanLine((string) ($data['email'] ?? ''));
$topic = trim((string) ($data['topic'] ?? ''));

$strLen = static fn(string $s): int => function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);

if ($name === '' || $strLen($name) > 100) {
    if ($fp !== false) { flock($fp, LOCK_UN); fclose($fp); }
    respond(422, false, 'Please enter your name (up to 100 characters).');
}
if ($strLen($company) > 100) {
    if ($fp !== false) { flock($fp, LOCK_UN); fclose($fp); }
    respond(422, false, 'Company name must be 100 characters or fewer.');
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $strLen($email) > 254) {
    if ($fp !== false) { flock($fp, LOCK_UN); fclose($fp); }
    respond(422, false, 'Please enter a valid email address.');
}
if ($topic === '') {
    if ($fp !== false) { flock($fp, LOCK_UN); fclose($fp); }
    respond(422, false, 'Please share a brief note about what you would like to talk about.');
}
if ($strLen($topic) > MAX_MESSAGE_CHARS) {
    if ($fp !== false) { flock($fp, LOCK_UN); fclose($fp); }
    respond(422, false, 'Your message must be 250 characters or fewer.');
}

// 7. Build and send formatted email
$host = $_SERVER['HTTP_HOST'] ?? 'keithgoode.com';
$subjectPrefix = str_starts_with(strtolower($host), 'staging.') ? '[Staging] ' : '';
$subject = sprintf('%sNew Let\'s Talk inquiry from %s', $subjectPrefix, $name);

$bodyLines = [
    'New contact form submission from ' . $host,
    str_repeat('-', 48),
    'Name:     ' . $name,
    'Company:  ' . ($company !== '' ? $company : '(Not provided)'),
    'Email:    ' . $email,
    'Received: ' . gmdate('Y-m-d H:i:s') . ' UTC',
    '',
    'What they would like to talk about:',
    $topic,
    '',
    str_repeat('-', 48),
    'Reply directly to this email to respond to ' . $name . '.',
];
$body = implode("\r\n", $bodyLines);

$safeReplyName = str_replace(['"', '\\'], '', $name);
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Keith L. Goode Website <' . FROM_EMAIL . '>',
    'Reply-To: "' . $safeReplyName . '" <' . $email . '>',
    'X-Mailer: PHP/' . phpversion(),
]);

$sent = @mail(RECIPIENT_EMAIL, $subject, $body, $headers, '-f' . FROM_EMAIL);

if (!$sent) {
    if ($fp !== false) { flock($fp, LOCK_UN); fclose($fp); }
    respond(500, false, 'Something went wrong while sending your message. Please try again shortly.');
}

// 8. Record timestamp for rate limiting after successful send
if ($fp !== false) {
    $timestamps[] = $now;
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($timestamps));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
}

respond(200, true, 'Thank you. Your message has been sent.');
