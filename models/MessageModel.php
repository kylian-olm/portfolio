<?php
/*
 * MODÈLE : les messages envoyés depuis le formulaire de contact.
 * Ils sont enregistrés dans le fichier data/messages.csv
 * (une ligne par message, ouvrable avec Excel).
 */
class MessageModel
{
    private $fichier = __DIR__ . '/../data/messages.csv';

    public function enregistrer($nom, $email, $type, $message)
    {
        // On ouvre le fichier en mode « ajout » (a = append)
        $f = fopen($this->fichier, 'a');
        if ($f === false) {
            return false;
        }

        // fputcsv écrit une ligne CSV proprement (gère les virgules et guillemets)
        fputcsv($f, [date('Y-m-d H:i'), $nom, $email, $type, $message], ';');
        fclose($f);
        return true;
    }
}
