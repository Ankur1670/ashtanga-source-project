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

function field($key, $max = 200)
{
    $value = trim((string)($_POST[$key] ?? ''));
    $value = str_replace(["\r", "\n"], ' ', $value);
    return htmlspecialchars(mb_substr($value, 0, $max), ENT_QUOTES, 'UTF-8');
}

$full_name     = field('fullName', 120);
$email         = trim((string)($_POST['email'] ?? ''));
$phone         = field('phone', 40);
$country       = field('country', 80);
$gender        = field('gender', 30);
$programType   = field('programType', 80);
$program       = field('program', 120);
$dates         = field('dates', 200);
$accommodation = field('accommodation', 40);
$experience    = field('experience', 40);
$heard         = field('heard', 120);
$message       = nl2br(htmlspecialchars(
    mb_substr(trim((string)($_POST['message'] ?? '')), 0, 2000),
    ENT_QUOTES,
    'UTF-8'
));

if ($full_name === '' || $phone === '' || $program === '' || $dates === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Please fill in all required fields with a valid email.', 422);
}

$safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');

$emailHeading = "Enrollment Form Detail - {$program}";
$emailSubject = "Enrollment Form Detail - {$program}";

$emailBody = "
<h2>{$emailHeading}</h2>
<p><strong>Name:</strong> {$full_name}</p>
<p><strong>Email:</strong> {$safeEmail}</p>
<p><strong>Phone / WhatsApp:</strong> {$phone}</p>
<p><strong>Country:</strong> {$country}</p>
<p><strong>Gender:</strong> {$gender}</p>
<p><strong>Program Type:</strong> {$programType}</p>
<p><strong>Program:</strong> {$program}</p>
<p><strong>Dates:</strong> {$dates}</p>
<p><strong>Accommodation:</strong> {$accommodation}</p>
<p><strong>Yoga Experience:</strong> {$experience}</p>
<p><strong>Heard About Us From:</strong> {$heard}</p>
<p><strong>Message:</strong><br>{$message}</p>
";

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
    $mail->addReplyTo($email, $full_name);

    $mail->isHTML(true);
    $mail->Subject = $emailSubject;
    $mail->Body    = $emailBody;
    $mail->AltBody = strip_tags($emailBody);

    $mail->send();

    respond(true, 'Your enrollment form was sent. We will reply within 24 hours.');
} catch (Exception $e) {
    error_log('Enrollment mail error: ' . $mail->ErrorInfo);
    respond(false, 'Sorry, your form could not be sent. Please try again or WhatsApp us.', 500);
}
