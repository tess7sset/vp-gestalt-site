<?php
/**
 * Modèle de configuration secrète pour mail.php.
 *
 * 1. Copier ce fichier en « mail-config.php » (dans le même dossier).
 * 2. Renseigner le mot de passe de la boîte mail IONOS.
 * 3. Déposer mail-config.php sur le serveur, à côté de mail.php.
 *
 * mail-config.php est ignoré par git (.gitignore) : ne jamais le committer.
 */

const SMTP_PASSWORD = 'mot-de-passe-de-la-boite-mail';
