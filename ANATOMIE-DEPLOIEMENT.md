# Activation dans Formation

Ajouter `Anatomie_Selection.gs` au projet Apps Script Formation. Dans la passerelle POST existante, ajouter ces deux actions au même routeur que les signalements et conserver le format de réponse de la passerelle.

| Action | Fonction |
| --- | --- |
| `anatomie_catalog` | `anatomieCatalog_()` |
| `anatomie_set_enabled` | `anatomieSetEnabled_(p.session, p.id, p.enabled)` |

La lecture renvoie uniquement les identifiants de planches retirées. L’écriture appelle le contrôle de session et du rôle administrateur du module Signalements. Les changements sont réversibles et stockés dans les propriétés du projet. Après ajout ou retrait d’une planche dans le catalogue, synchroniser la liste `ANATOMIE_IDS`.

Publier une nouvelle version du déploiement existant, avec sa même URL. Avant de fusionner, vérifier l’ouverture d’Anatomie, le retrait et la réactivation avec un administrateur, la disparition d’un exercice retiré dans le catalogue et les séances, et le refus d’écriture avec une session ordinaire ou expirée.
