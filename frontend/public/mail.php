<?php
/**
 * Envoi du formulaire de contact — hébergement IONOS avec PHP.
 *
 * Ce script reçoit les données du formulaire Angular (en POST/JSON) et envoie
 * un e-mail à la boîte du cabinet, via le serveur SMTP authentifié d'IONOS
 * (smtp.ionos.fr). On n'utilise pas la fonction mail() native de PHP : sur
 * l'hébergement mutualisé IONOS, elle est souvent bloquée ou finit en spam.
 * Aucune donnée n'est transmise à un service tiers : tout reste chez IONOS.
 *
 * ┌─ À COMPLÉTER par Valérie / l'admin ─────────────────────────────────────┐
 * │  Mot de passe SMTP : dans mail-config.php (non versionné, à créer à     │
 * │  partir de mail-config.example.php et à déposer à côté de ce fichier).  │
 * └─────────────────────────────────────────────────────────────────────────┘
 *
 * Déploiement : ce fichier (et le dossier PHPMailer/ à côté) est copié
 * automatiquement à la racine du site (dossier public/), donc accessible à
 * l'adresse  https://.../mail.php
 */

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as PHPMailerException;

/* =========================================================================
 *  CONFIGURATION — les seules lignes à adapter
 * ========================================================================= */

// Adresse qui RECEVRA les messages du formulaire (boîte du cabinet).
const DESTINATAIRE = 'petoton.valerie@gestalt-lyon.com';

// Boîte mail IONOS utilisée pour l'envoi (même boîte que ci-dessus : une
// vraie boîte "Email Basic" IONOS, avec son propre mot de passe — on
// s'authentifie avec elle pour envoyer, redirection Gmail incluse).
const EXPEDITEUR = 'petoton.valerie@gestalt-lyon.com';

// Mot de passe de cette boîte mail : défini (SMTP_PASSWORD) dans mail-config.php,
// fichier NON versionné (.gitignore) à déposer à côté de mail.php sur le serveur.
// Modèle : mail-config.example.php.
require __DIR__ . '/mail-config.php';

// Serveur SMTP sortant d'IONOS (valable pour la plupart des domaines IONOS ;
// vérifier dans l'espace client si un autre serveur est indiqué).
const SMTP_HOST = 'smtp.ionos.fr';
const SMTP_PORT = 465; // Confirmé dans l'espace client IONOS (serveur sortant, SSL/TLS).

// Préfixe du sujet de l'e-mail reçu.
const SUJET_PREFIXE = 'Site — demande de contact';

// Nom affiché comme signataire du mail de confirmation envoyé au visiteur.
const NOM_CABINET = 'Valérie Petoton';

// Téléphone indiqué dans la confirmation pour les demandes urgentes.
const TEL_CABINET = '06 64 79 33 54';

/* =========================================================================
 *  Le reste ne nécessite pas de modification.
 * ========================================================================= */

header('Content-Type: application/json; charset=utf-8');

// Répond uniquement aux requêtes POST.
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Méthode non autorisée.']);
    exit;
}

// Récupère le corps de la requête, qu'il soit en JSON ou en formulaire classique.
$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$champ = static function (string $cle) use ($data): string {
    return trim((string) ($data[$cle] ?? ''));
};

$nom     = $champ('name');
$email   = $champ('email');
$tel     = $champ('phone');
$message = $champ('message');
$rgpd    = !empty($data['rgpd']);
$piege   = $champ('website'); // honeypot anti-robot (champ caché, doit rester vide)

/* ---- Validations serveur (ne jamais faire confiance au seul JS) ---- */

// Un robot a rempli le champ piège → on fait semblant que tout va bien.
if ($piege !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$erreurs = [];
if ($nom === '') {
    $erreurs[] = 'nom manquant';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $erreurs[] = 'e-mail invalide';
}
if ($message === '') {
    $erreurs[] = 'message manquant';
}
if (!$rgpd) {
    $erreurs[] = 'consentement requis';
}

if ($erreurs) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => implode(', ', $erreurs)]);
    exit;
}

$nom   = strip_tags($nom);
$email = strip_tags($email);

/**
 * Envoie un e-mail via le SMTP authentifié d'IONOS.
 * Le « De » reste toujours l'adresse du domaine (exigence IONOS pour la
 * délivrabilité) ; le « Répondre à » est passé en paramètre selon le cas.
 */
$envoyerMail = static function (
    string $destinataire,
    string $nomExpediteur,
    string $sujet,
    string $corps,
    string $replyToNom,
    string $replyToEmail
): bool {
    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        $mail->Host       = SMTP_HOST;
        $mail->Port       = SMTP_PORT;
        $mail->SMTPAuth   = true;
        $mail->Username   = EXPEDITEUR;
        $mail->Password   = SMTP_PASSWORD;
        $mail->SMTPSecure = SMTP_PORT === 465 ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
        $mail->CharSet    = 'UTF-8';

        $mail->setFrom(EXPEDITEUR, $nomExpediteur);
        $mail->addAddress($destinataire);
        $mail->addReplyTo($replyToEmail, $replyToNom);

        $mail->isHTML(false);
        $mail->Subject = $sujet;
        $mail->Body    = $corps;

        return $mail->send();
    } catch (PHPMailerException $e) {
        error_log('mail.php — échec envoi SMTP : ' . $mail->ErrorInfo);
        return false;
    }
};

/* ---- 1) Mail vers le cabinet (le message du visiteur) ----
 * Reply-To = le visiteur → « Répondre » écrit directement au visiteur.
 */
$corpsCabinet = "Nouveau message depuis le formulaire de contact du site.\n\n"
    . "Nom       : {$nom}\n"
    . "E-mail    : {$email}\n"
    . "Téléphone : " . ($tel !== '' ? $tel : 'non renseigné') . "\n"
    . "\n"
    . "Message :\n{$message}\n";

$envoye = $envoyerMail(
    DESTINATAIRE,
    SUJET_PREFIXE,
    SUJET_PREFIXE . ' — ' . $nom,
    $corpsCabinet,
    $nom,
    $email
);

if (!$envoye) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => "L'envoi a échoué côté serveur."]);
    exit;
}

/* ---- 2) Mail de confirmation vers le visiteur (best-effort) ----
 * Reply-To = le cabinet → si le visiteur répond, ça arrive chez Valérie.
 * Un échec ici n'annule pas la demande : le cabinet a déjà reçu le message.
 */
$corpsVisiteur = "Bonjour {$nom},\n\n"
    . "J'ai bien reçu votre message et je vous en remercie.\n"
    . "Je reviens vers vous dans les meilleurs délais.\n\n"
    . "Pour une demande urgente, vous pouvez me joindre au " . TEL_CABINET . ".\n\n"
    . "Pour rappel, voici le message que vous m'avez adressé :\n"
    . "----------------------------------------\n"
    . "{$message}\n"
    . "----------------------------------------\n\n"
    . "À bientôt,\n"
    . NOM_CABINET . "\n";

$envoyerMail(
    $email,
    NOM_CABINET,
    'Votre message a bien été reçu',
    $corpsVisiteur,
    NOM_CABINET,
    DESTINATAIRE
);

echo json_encode(['ok' => true]);
