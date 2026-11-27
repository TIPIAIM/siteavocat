# Configuration du formulaire AOD AVOCATS

Le formulaire envoie directement à l’API officielle EmailJS avec fetch : aucun paquet à installer. Les trois champs, les validations et les styles sont conservés. Le bouton est bloqué pendant l’envoi ; les champs sont vidés après une réponse positive seulement. L’ancienne variable VITE_fo n’est plus utilisée par ce composant.

## 1. Créer le compte et connecter la messagerie

1. Ouvrir https://dashboard.emailjs.com/ et créer un compte ou se connecter.
2. Dans Email Services, choisir Add New Service.
3. Sélectionner le fournisseur de la boîte qui enverra les notifications. Utiliser Gmail/Outlook si la boîte y est hébergée, ou un service SMTP compatible proposé pour une autre messagerie.
4. Autoriser la connexion ou renseigner les paramètres fournis par l’hébergeur de messagerie dans EmailJS uniquement.
5. Tester le service et conserver son Service ID (service_...).

EmailJS utilise cette messagerie pour envoyer une notification au cabinet ; ce n’est pas une boîte de réception.

## 2. Créer le modèle

Dans Email Templates, créer un modèle. Ouvrir l’éditeur de code HTML du contenu, puis coller le contenu de docs/emailjs-contact.html. Selon l’éditeur, coller le document complet ou uniquement le contenu entre les balises body s’il fournit déjà le document HTML.

Configurer les champs du modèle :

| Champ EmailJS | Valeur |
| --- | --- |
| To Email | contact@aod-avocats.com (ou la boîte choisie pour recevoir les demandes) |
| From Name | AOD AVOCATS — Formulaire de contact |
| From Email | Cocher l’adresse par défaut du service connecté |
| Reply To | {{email}} |
| Subject | Nouvelle demande de contact — {{name}} |
| CC / BCC | Laisser vide sauf besoin de copie |

Ne pas utiliser l’adresse du visiteur comme From Email. Reply To permet de lui répondre directement. Enregistrer puis noter le Template ID (template_...).

Le modèle utilise exactement {{name}}, {{email}}, {{message}} : respecter ces noms. Conserver les doubles accolades, qui échappent le contenu saisi.

## 3. Récupérer la clé publique

Dans les paramètres du compte EmailJS, rubrique API Keys, copier la Public Key. Ne jamais mettre de clé privée ni de mot de passe SMTP dans le projet frontend.

## 4. Configurer le projet local

Créer ou compléter .env.local à la racine sans écraser ses autres variables. Reprendre les trois lignes de .env.emailjs.example et remplacer toutes les valeurs d’exemple par les valeurs réelles :

```dotenv
VITE_EMAILJS_SERVICE_ID=service_votre_identifiant
VITE_EMAILJS_TEMPLATE_ID=template_votre_identifiant
VITE_EMAILJS_PUBLIC_KEY=votre_cle_publique
```

Redémarrer npm run dev après la modification. Aucun npm install supplémentaire n’est nécessaire. Ces valeurs VITE sont publiques dans le navigateur ; c’est attendu pour la clé publique EmailJS.

## 5. Tester

1. Dans le modèle EmailJS, utiliser Test It avec un nom, une adresse email de test que vous contrôlez et un message de plus de 10 caractères.
2. Vérifier la réception dans la boîte du cabinet et les indésirables.
3. Sur le site local, remplir Nom, Email, Message et cliquer sur Envoyer.
4. Vérifier le libellé Envoi en cours, puis le message de réussite et la remise à zéro des champs.
5. Vérifier l’email reçu et utiliser Répondre : le destinataire doit être l’adresse saisie dans le formulaire.
6. Vérifier qu’un nom invalide, un email invalide ou un message de moins de 10 caractères empêche l’envoi.
7. Tester une erreur réseau : le message d’erreur doit apparaître et la saisie doit rester présente.

Une réponse positive de l’API confirme l’acceptation de la demande ; vérifier la boîte destinataire pour confirmer la livraison effective.

## 6. Mise en ligne sur Vercel

Dans le projet Vercel : Settings > Environment Variables, ajouter les trois mêmes noms et leurs vraies valeurs pour Production et, si utile, Preview. Redéployer le projet : Vite intègre ces variables lors du build. Tester ensuite le vrai formulaire sur le domaine de production.

Si une restriction de domaines est configurée dans EmailJS, y autoriser l’origine exacte du site (https et www éventuel), ainsi que l’origine localhost utilisée pour les essais. Les options de restriction peuvent dépendre de l’offre EmailJS.

## Dépannage

| Symptôme | Vérification |
| --- | --- |
| Formulaire temporairement indisponible | Trois variables présentes, serveur Vite redémarré ou Vercel redéployé |
| Envoi refusé | Service ID, Template ID, Public Key et service connecté ; consulter Email History et la réponse réseau EmailJS |
| Succès mais aucun email reçu | To Email, indésirables et historique EmailJS/fournisseur |
| Répondre vise la mauvaise adresse | Reply To doit contenir exactement {{email}} |
| Trop de demandes | Quota du compte et limite API de 1 demande/seconde |

Ne pas activer une exigence CAPTCHA sur ce modèle sans ajouter aussi le CAPTCHA au formulaire : cette intégration à trois champs n’envoie pas de jeton CAPTCHA.

Documentation : https://www.emailjs.com/docs/rest-api/send/ et https://www.emailjs.com/docs/tutorial/creating-email-template/
