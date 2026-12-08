<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json; charset=utf-8');

function respond($ok, $message, $code = 200)
{
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'message' => $message]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request.', 405);
}

// Hidden spam trap: real visitors leave it empty.
if (!empty($_POST['website'])) {
    respond(true, 'Thank you.');
}

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

$config = require __DIR__ . '/mail-config.php';

// =========================
// SANITIZE INPUTS
// =========================

function field($key, $max = 200)
{
    $value = trim((string)($_POST[$key] ?? ''));
    $value = str_replace(["\r", "\n"], ' ', $value);
    return htmlspecialchars(mb_substr($value, 0, $max), ENT_QUOTES, 'UTF-8');
}

$first_name  = field('firstName', 80);
$last_name   = field('lastName', 80);
$email       = trim((string)($_POST['email'] ?? ''));
$country     = field('countryCode', 10);
$mobile      = field('mobile', 30);
$full_phone  = trim($country . ' ' . $mobile);
$gender      = field('gender', 30);
$courseName  = field('course', 120);
$accommodation = field('accommodation', 40);
$message     = nl2br(htmlspecialchars(
    mb_substr(trim((string)($_POST['message'] ?? '')), 0, 2000),
    ENT_QUOTES,
    'UTF-8'
));

if ($first_name === '' || $last_name === '' || $mobile === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Please fill in all required fields with a valid email.', 422);
}

$safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');

// =========================
// DYNAMIC HEADING + SUBJECT
// =========================

$emailHeading = "Enquiry Form Detail - {$courseName}";
$emailSubject = "Enquiry Form Detail - {$courseName}";

// =========================
// EMAIL BODY
// =========================

$emailBody = "
<h2>{$emailHeading}</h2>
<p><strong>Name:</strong> {$first_name} {$last_name}</p>
<p><strong>Email:</strong> {$safeEmail}</p>
<p><strong>WhatsApp / Mobile Number:</strong> {$full_phone}</p>
<p><strong>Gender:</strong> {$gender}</p>
<p><strong>Course:</strong> {$courseName}</p>
<p><strong>Accommodation Type:</strong> {$accommodation}</p>
<p><strong>Message:</strong><br>{$message}</p>
";

// =========================
// PHPMAILER
// =========================

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = $config['host'];
    $mail->SMTPAuth   = true;
    $mail->Username   = $config['username'];
    $mail->Password   = $config['password'];
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = $config['port'];
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom($config['from'], $config['fromName']);
    $mail->addAddress($config['to']);

    foreach ($config['cc'] as $cc) {
        $mail->addCC($cc);
    }

    // Reply goes to the visitor.
    $mail->addReplyTo($email, $first_name . ' ' . $last_name);

    $mail->isHTML(true);
    $mail->Subject = $emailSubject;
    $mail->Body    = $emailBody;
    $mail->AltBody = strip_tags($emailBody);

    $mail->send();

    respond(true, 'Thank you! Your enquiry was sent. We will reply within 24 hours.');
} catch (Exception $e) {
    error_log('Enquiry mail error: ' . $mail->ErrorInfo);
    respond(false, 'Sorry, your message could not be sent. Please try again or WhatsApp us.', 500);
}
