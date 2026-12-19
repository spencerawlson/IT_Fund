"""FR/ES translations for lab validator messages (2026-12-19).

Keyed by the English message template exactly as validators.py and
friends return it, with {0}/{1}/... for interpolated values (targets,
counts, product names, commands). The mechanism — pattern matching,
placeholder substitution, English fallback, and the AST coverage
extraction that keeps this table complete — lives in
labs/validators_i18n.py. French is fr-FR (vous), Spanish tú, matching
labs/i18n_data.py and labs/missions_i18n.py. Typed commands, code,
identifiers and simulated tool output stay English verbatim; entries
that are pure command/code therefore map to themselves.
"""
from __future__ import annotations

VALIDATOR_MESSAGES: dict[str, dict[str, str]] = {
    # ---- definitions/cloud.py ----
    'Identity confirmed: you know who you are in this account.': {
        'fr': 'Identité confirmée : vous savez qui vous êtes dans ce compte.',
        'es': 'Identidad confirmada: sabes quién eres en esta cuenta.',
    },
    'Run aws sts get-caller-identity first.': {
        'fr': "Lancez d'abord aws sts get-caller-identity.",
        'es': 'Ejecuta primero aws sts get-caller-identity.',
    },
    'You inventoried the fleet: {0} EC2 instances recorded.': {
        'fr': 'Vous avez inventorié la flotte : {0} instances EC2 enregistrées.',
        'es': 'Inventariaste la flota: {0} instancias EC2 registradas.',
    },
    'List the EC2 instances: aws ec2 describe-instances.': {
        'fr': 'Listez les instances EC2 : aws ec2 describe-instances.',
        'es': 'Lista las instancias EC2: aws ec2 describe-instances.',
    },
    'Your instance is launched and running.': {
        'fr': "Votre instance est lancée et en cours d'exécution.",
        'es': 'Tu instancia está lanzada y en ejecución.',
    },
    'Launch an instance: aws ec2 run-instances --image-id ami-0abc --instance-type t3.micro --subnet-id subnet-pub1.': {
        'fr': 'Lancez une instance : aws ec2 run-instances --image-id ami-0abc --instance-type t3.micro --subnet-id subnet-pub1.',
        'es': 'Lanza una instancia: aws ec2 run-instances --image-id ami-0abc --instance-type t3.micro --subnet-id subnet-pub1.',
    },
    'Bucket created and an object uploaded to it.': {
        'fr': 'Bucket créé et un objet y a été téléversé.',
        'es': 'Bucket creado y un objeto subido a él.',
    },
    'Create a bucket (aws s3 mb s3://<name>) and upload a file (aws s3 cp <file> s3://<name>).': {
        'fr': 'Créez un bucket (aws s3 mb s3://<name>) et téléversez un fichier (aws s3 cp <file> s3://<name>).',
        'es': 'Crea un bucket (aws s3 mb s3://<name>) y sube un archivo (aws s3 cp <file> s3://<name>).',
    },
    'Your VPC exists and has a subnet inside it.': {
        'fr': 'Votre VPC existe et contient un sous-réseau.',
        'es': 'Tu VPC existe y tiene una subred dentro.',
    },
    'Create a VPC (aws ec2 create-vpc --cidr-block 10.1.0.0/16), then a subnet in it (aws ec2 create-subnet --vpc-id <vpc> --cidr-block 10.1.1.0/24).': {
        'fr': 'Créez un VPC (aws ec2 create-vpc --cidr-block 10.1.0.0/16), puis un sous-réseau dedans (aws ec2 create-subnet --vpc-id <vpc> --cidr-block 10.1.1.0/24).',
        'es': 'Crea una VPC (aws ec2 create-vpc --cidr-block 10.1.0.0/16) y luego una subred en ella (aws ec2 create-subnet --vpc-id <vpc> --cidr-block 10.1.1.0/24).',
    },
    'Load balancer inspected: both targets report healthy.': {
        'fr': 'Load balancer inspecté : les deux cibles sont en bonne santé.',
        'es': 'Balanceador de carga inspeccionado: ambos destinos reportan estar sanos.',
    },
    'Describe the load balancer, then check target health: aws elbv2 describe-target-health --target-group-arn <arn> (get the ARN from describe-target-groups).': {
        'fr': "Décrivez le load balancer, puis vérifiez la santé des cibles : aws elbv2 describe-target-health --target-group-arn <arn> (récupérez l'ARN depuis describe-target-groups).",
        'es': 'Describe el balanceador de carga y luego comprueba la salud de los destinos: aws elbv2 describe-target-health --target-group-arn <arn> (obtén el ARN de describe-target-groups).',
    },
    'Alarms reviewed: one is in ALARM state and needs attention.': {
        'fr': "Alarmes examinées : l'une est en état ALARM et demande de l'attention.",
        'es': 'Alarmas revisadas: una está en estado ALARM y necesita atención.',
    },
    'Review the CloudWatch alarms: aws cloudwatch describe-alarms.': {
        'fr': 'Examinez les alarmes CloudWatch : aws cloudwatch describe-alarms.',
        'es': 'Revisa las alarmas de CloudWatch: aws cloudwatch describe-alarms.',
    },
    'Launch an instance first, then terminate it to prove cleanup.': {
        'fr': "Lancez d'abord une instance, puis terminez-la pour prouver le nettoyage.",
        'es': 'Lanza primero una instancia y luego termínala para demostrar la limpieza.',
    },
    'Cleanup verified: no student-launched instances are still running.': {
        'fr': "Nettoyage vérifié : aucune instance lancée par l'étudiant ne tourne encore.",
        'es': 'Limpieza verificada: ninguna instancia lanzada por el estudiante sigue en ejecución.',
    },
    'Terminate the instance you launched: aws ec2 terminate-instances --instance-ids <id>.': {
        'fr': "Terminez l'instance que vous avez lancée : aws ec2 terminate-instances --instance-ids <id>.",
        'es': 'Termina la instancia que lanzaste: aws ec2 terminate-instances --instance-ids <id>.',
    },
    'PowerUserFlawed has no policy document yet — rewrite it with iam put-policy.': {
        'fr': "PowerUserFlawed n'a pas encore de document de politique — réécrivez-le avec iam put-policy.",
        'es': 'PowerUserFlawed aún no tiene documento de política: reescríbelo con iam put-policy.',
    },
    'The policy needs a non-empty Statement list.': {
        'fr': "La politique a besoin d'une liste Statement non vide.",
        'es': 'La política necesita una lista Statement no vacía.',
    },
    'No Allow statements — the deploy role still needs scoped permissions to do its job.': {
        'fr': 'Aucune instruction Allow — le rôle de déploiement a toujours besoin de permissions limitées pour faire son travail.',
        'es': 'Sin instrucciones Allow: el rol de despliegue sigue necesitando permisos acotados para hacer su trabajo.',
    },
    'Still allows Action "*" — replace the wildcard with the specific deploy actions.': {
        'fr': 'Autorise encore Action "*" — remplacez le caractère générique par les actions de déploiement précises.',
        'es': 'Sigue permitiendo Action "*": reemplaza el comodín por las acciones de despliegue concretas.',
    },
    'Allows iam:* — that is a privilege-escalation path. Scope or remove IAM actions.': {
        'fr': "Autorise iam:* — c'est une voie d'escalade de privilèges. Limitez ou retirez les actions IAM.",
        'es': 'Permite iam:*: es una vía de escalada de privilegios. Acota o elimina las acciones IAM.',
    },
    'Grants write actions on Resource "*" — scope resources to the buckets/roles the deploy role actually needs.': {
        'fr': 'Accorde des actions d\'écriture sur Resource "*" — limitez les ressources aux buckets/rôles dont le rôle de déploiement a réellement besoin.',
        'es': 'Concede acciones de escritura en Resource "*": acota los recursos a los buckets/roles que el rol de despliegue realmente necesita.',
    },
    'The policy allows nothing useful — keep the deploy actions the role needs, just scoped to specific resources.': {
        'fr': "La politique n'autorise rien d'utile — gardez les actions de déploiement dont le rôle a besoin, limitées à des ressources précises.",
        'es': 'La política no permite nada útil: conserva las acciones de despliegue que el rol necesita, acotadas a recursos concretos.',
    },
    'PowerUserFlawed now follows least privilege: scoped actions, scoped resources.': {
        'fr': 'PowerUserFlawed respecte désormais le moindre privilège : actions limitées, ressources limitées.',
        'es': 'PowerUserFlawed ahora sigue el mínimo privilegio: acciones acotadas, recursos acotados.',
    },
    'You inventoried the IAM users and roles.': {
        'fr': 'Vous avez inventorié les utilisateurs et les rôles IAM.',
        'es': 'Inventariaste los usuarios y roles IAM.',
    },
    'List the identities first: iam list-users and iam list-roles.': {
        'fr': "Listez d'abord les identités : iam list-users et iam list-roles.",
        'es': 'Lista primero las identidades: iam list-users e iam list-roles.',
    },
    'You read {0} managed policies.': {
        'fr': 'Vous avez lu {0} politiques gérées.',
        'es': 'Leíste {0} políticas administradas.',
    },
    'Read the policy documents: iam get-policy <name> (at least 3 of the 4).': {
        'fr': 'Lisez les documents de politique : iam get-policy <name> (au moins 3 sur 4).',
        'es': 'Lee los documentos de política: iam get-policy <name> (al menos 3 de 4).',
    },
    'Simulator confirms dev can read from dev-bucket.': {
        'fr': 'Le simulateur confirme que dev peut lire depuis dev-bucket.',
        'es': 'El simulador confirma que dev puede leer de dev-bucket.',
    },
    'Use the simulator: iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv — expect ALLOW.': {
        'fr': 'Utilisez le simulateur : iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv — attendez ALLOW.',
        'es': 'Usa el simulador: iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv — espera ALLOW.',
    },
    'Confirmed: DeployRole can run IAM actions — the policy is far too broad.': {
        'fr': 'Confirmé : DeployRole peut exécuter des actions IAM — la politique est bien trop large.',
        'es': 'Confirmado: DeployRole puede ejecutar acciones IAM; la política es demasiado amplia.',
    },
    'Find the flaw: iam simulate role/DeployRole iam:CreateUser * — a deploy role should never be able to do that.': {
        'fr': 'Trouvez la faille : iam simulate role/DeployRole iam:CreateUser * — un rôle de déploiement ne devrait jamais pouvoir faire cela.',
        'es': 'Encuentra el fallo: iam simulate role/DeployRole iam:CreateUser * — un rol de despliegue nunca debería poder hacer eso.',
    },
    'DeployRole has no trust policy statements — set one with iam set-trust-policy.': {
        'fr': "DeployRole n'a aucune instruction de politique d'approbation — définissez-en une avec iam set-trust-policy.",
        'es': 'DeployRole no tiene instrucciones de política de confianza: define una con iam set-trust-policy.',
    },
    'The trust policy names no AWS principal — who is allowed to assume DeployRole?': {
        'fr': "La politique d'approbation ne nomme aucun principal AWS — qui est autorisé à assumer DeployRole ?",
        'es': 'La política de confianza no nombra ningún principal de AWS: ¿quién puede asumir DeployRole?',
    },
    'Principal "*" lets any AWS account assume the role — scope it to a specific role ARN (arn:aws:iam::<account>:role/<name>).': {
        'fr': 'Principal "*" laisse n\'importe quel compte AWS assumer le rôle — limitez-le à un ARN de rôle précis (arn:aws:iam::<account>:role/<name>).',
        'es': 'Principal "*" deja que cualquier cuenta de AWS asuma el rol: acótalo a un ARN de rol concreto (arn:aws:iam::<account>:role/<name>).',
    },
    'Use a full role ARN as the principal, e.g. arn:aws:iam::123456789012:role/Deployer.': {
        'fr': 'Utilisez un ARN de rôle complet comme principal, par ex. arn:aws:iam::123456789012:role/Deployer.',
        'es': 'Usa un ARN de rol completo como principal, p. ej. arn:aws:iam::123456789012:role/Deployer.',
    },
    'Add a Condition to the trust policy (e.g. MFA required) — trust should constrain when assumption is allowed, not just who.': {
        'fr': "Ajoutez une Condition à la politique d'approbation (par ex. MFA requis) — l'approbation doit contraindre quand l'assomption est autorisée, pas seulement qui.",
        'es': 'Añade una Condition a la política de confianza (p. ej. MFA obligatorio): la confianza debe limitar cuándo se permite asumir el rol, no solo quién.',
    },
    'DeployRole trust is scoped to a specific principal with conditions.': {
        'fr': "L'approbation de DeployRole est limitée à un principal précis avec des conditions.",
        'es': 'La confianza de DeployRole está acotada a un principal concreto con condiciones.',
    },
    "dev now has permissions boundary '{0}'.": {
        'fr': "dev a désormais la limite de permissions '{0}'.",
        'es': "dev ahora tiene el límite de permisos '{0}'.",
    },
    'Set a permissions boundary: iam set-boundary --user dev --policy <name>.': {
        'fr': 'Définissez une limite de permissions : iam set-boundary --user dev --policy <name>.',
        'es': 'Define un límite de permisos: iam set-boundary --user dev --policy <name>.',
    },
    'Verified: dev can read the bucket and cannot escalate via IAM.': {
        'fr': 'Vérifié : dev peut lire le bucket et ne peut pas escalader via IAM.',
        'es': 'Verificado: dev puede leer el bucket y no puede escalar vía IAM.',
    },
    'iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv (expect ALLOW)': {
        'fr': 'iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv (attendez ALLOW)',
        'es': 'iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv (espera ALLOW)',
    },
    'iam simulate user/dev iam:CreateUser * (expect DENY)': {
        'fr': 'iam simulate user/dev iam:CreateUser * (attendez DENY)',
        'es': 'iam simulate user/dev iam:CreateUser * (espera DENY)',
    },
    'Prove least privilege with the simulator: {0}': {
        'fr': 'Prouvez le moindre privilège avec le simulateur : {0}',
        'es': 'Demuestra el mínimo privilegio con el simulador: {0}',
    },
    # ---- definitions/docker_fundamentals.py ----
    'You verified the Docker Engine is up and healthy.': {
        'fr': 'Vous avez vérifié que le moteur Docker est actif et en bonne santé.',
        'es': 'Verificaste que el motor de Docker está activo y sano.',
    },
    'The Docker Engine has not been verified yet.': {
        'fr': "Le moteur Docker n'a pas encore été vérifié.",
        'es': 'El motor de Docker aún no se ha verificado.',
    },
    'You have a container running.': {
        'fr': "Vous avez un conteneur en cours d'exécution.",
        'es': 'Tienes un contenedor en ejecución.',
    },
    'No running container has been recorded yet.': {
        'fr': "Aucun conteneur en cours d'exécution n'a encore été enregistré.",
        'es': 'Aún no se ha registrado ningún contenedor en ejecución.',
    },
    'You published a container port and reached the app through it.': {
        'fr': "Vous avez publié un port de conteneur et atteint l'application par ce port.",
        'es': 'Publicaste un puerto del contenedor y llegaste a la aplicación por él.',
    },
    'Publish a port (-p HOST:CONTAINER) and curl the host port.': {
        'fr': "Publiez un port (-p HOST:CONTAINER) et faites un curl sur le port de l'hôte.",
        'es': 'Publica un puerto (-p HOST:CONTAINER) y haz curl al puerto del host.',
    },
    'You ran a command inside the container and read its logs.': {
        'fr': 'Vous avez exécuté une commande dans le conteneur et lu ses journaux.',
        'es': 'Ejecutaste un comando dentro del contenedor y leíste sus registros.',
    },
    'Both docker exec and docker logs are needed here.': {
        'fr': 'docker exec et docker logs sont tous les deux nécessaires ici.',
        'es': 'Aquí se necesitan tanto docker exec como docker logs.',
    },
    'You built your own image from the Dockerfile.': {
        'fr': 'Vous avez construit votre propre image depuis le Dockerfile.',
        'es': 'Construiste tu propia imagen desde el Dockerfile.',
    },
    'Build the image: docker build -t <name>:<tag> .': {
        'fr': "Construisez l'image : docker build -t <name>:<tag> .",
        'es': 'Construye la imagen: docker build -t <name>:<tag> .',
    },
    'Your data survived the container: the volume persisted it.': {
        'fr': 'Vos données ont survécu au conteneur : le volume les a persistées.',
        'es': 'Tus datos sobrevivieron al contenedor: el volumen los persistió.',
    },
    'Write data with a volume mounted, replace the container, and read the data back.': {
        'fr': 'Écrivez des données avec un volume monté, remplacez le conteneur, et relisez les données.',
        'es': 'Escribe datos con un volumen montado, reemplaza el contenedor y vuelve a leer los datos.',
    },
    'Your containers talk to each other on the custom network.': {
        'fr': 'Vos conteneurs se parlent sur le réseau personnalisé.',
        'es': 'Tus contenedores se hablan en la red personalizada.',
    },
    'Create a custom network, attach containers, and ping between them by name.': {
        'fr': 'Créez un réseau personnalisé, attachez les conteneurs, et pinguez entre eux par nom.',
        'es': 'Crea una red personalizada, conecta los contenedores y haz ping entre ellos por nombre.',
    },
    'You deployed the multi-container stack with Compose.': {
        'fr': 'Vous avez déployé la pile multi-conteneurs avec Compose.',
        'es': 'Desplegaste la pila multicontenedor con Compose.',
    },
    'Bring the stack up: docker compose up -d.': {
        'fr': 'Démarrez la pile : docker compose up -d.',
        'es': 'Levanta la pila: docker compose up -d.',
    },
    # ---- definitions/linux_terminal.py ----
    'You navigated to /var/log.': {
        'fr': "Vous avez navigué jusqu'à /var/log.",
        'es': 'Navegaste hasta /var/log.',
    },
    'Change into /var/log: cd /var/log.': {
        'fr': 'Entrez dans /var/log : cd /var/log.',
        'es': 'Entra en /var/log: cd /var/log.',
    },
    'You backed notes.txt up into projects/backup/.': {
        'fr': 'Vous avez sauvegardé notes.txt dans projects/backup/.',
        'es': 'Respaldaste notes.txt en projects/backup/.',
    },
    'Create ~/projects/backup and copy notes.txt into it: mkdir ~/projects/backup && cp ~/notes.txt ~/projects/backup/.': {
        'fr': 'Créez ~/projects/backup et copiez notes.txt dedans : mkdir ~/projects/backup && cp ~/notes.txt ~/projects/backup/.',
        'es': 'Crea ~/projects/backup y copia notes.txt dentro: mkdir ~/projects/backup && cp ~/notes.txt ~/projects/backup/.',
    },
    'notes.txt is now owner-only (600).': {
        'fr': 'notes.txt est désormais réservé au propriétaire (600).',
        'es': 'notes.txt ahora es solo para el propietario (600).',
    },
    'Restrict notes.txt to owner read/write: chmod 600 ~/notes.txt.': {
        'fr': 'Limitez notes.txt à la lecture/écriture du propriétaire : chmod 600 ~/notes.txt.',
        'es': 'Restringe notes.txt a lectura/escritura del propietario: chmod 600 ~/notes.txt.',
    },
    'You extracted every ERROR line from syslog into ~/errors.txt.': {
        'fr': 'Vous avez extrait chaque ligne ERROR de syslog dans ~/errors.txt.',
        'es': 'Extrajiste cada línea ERROR de syslog a ~/errors.txt.',
    },
    'Pull the ERROR lines out of /var/log/syslog: grep ERROR /var/log/syslog > ~/errors.txt.': {
        'fr': 'Extrayez les lignes ERROR de /var/log/syslog : grep ERROR /var/log/syslog > ~/errors.txt.',
        'es': 'Extrae las líneas ERROR de /var/log/syslog: grep ERROR /var/log/syslog > ~/errors.txt.',
    },
    'The runaway backup-agent process is gone.': {
        'fr': 'Le processus backup-agent hors de contrôle a disparu.',
        'es': 'El proceso backup-agent descontrolado ya no está.',
    },
    'Find the CPU-hogging process with ps aux or top, then kill its PID.': {
        'fr': 'Trouvez le processus qui consomme le CPU avec ps aux ou top, puis tuez son PID.',
        'es': 'Encuentra el proceso que consume la CPU con ps aux o top, y luego mata su PID.',
    },
    'nginx is running again with a valid configuration.': {
        'fr': 'nginx tourne de nouveau avec une configuration valide.',
        'es': 'nginx vuelve a estar en ejecución con una configuración válida.',
    },
    'Diagnose the failure (systemctl status nginx, journalctl -u nginx), fix the config (a backup exists at /etc/nginx/nginx.conf.bak), then systemctl start nginx.': {
        'fr': 'Diagnostiquez la panne (systemctl status nginx, journalctl -u nginx), corrigez la config (une sauvegarde existe dans /etc/nginx/nginx.conf.bak), puis systemctl start nginx.',
        'es': 'Diagnostica el fallo (systemctl status nginx, journalctl -u nginx), corrige la configuración (hay una copia en /etc/nginx/nginx.conf.bak) y luego systemctl start nginx.',
    },
    "You identified sshd's listening port.": {
        'fr': "Vous avez identifié le port d'écoute de sshd.",
        'es': 'Identificaste el puerto de escucha de sshd.',
    },
    "Inspect listening sockets (ss -tuln) and record sshd's port in ~/ssh_port.txt.": {
        'fr': 'Inspectez les sockets en écoute (ss -tuln) et enregistrez le port de sshd dans ~/ssh_port.txt.',
        'es': 'Inspecciona los sockets en escucha (ss -tuln) y registra el puerto de sshd en ~/ssh_port.txt.',
    },
    'The deploy user exists and has a password set.': {
        'fr': "L'utilisateur deploy existe et a un mot de passe défini.",
        'es': 'El usuario deploy existe y tiene una contraseña definida.',
    },
    'Create the deploy user and set its password: useradd -m deploy && passwd deploy.': {
        'fr': "Créez l'utilisateur deploy et définissez son mot de passe : useradd -m deploy && passwd deploy.",
        'es': 'Crea el usuario deploy y define su contraseña: useradd -m deploy && passwd deploy.',
    },
    # ---- definitions/pentesting.py ----
    'All 3 lab hosts confirmed up: {0}.': {
        'fr': 'Les 3 hôtes du labo sont confirmés actifs : {0}.',
        'es': 'Los 3 hosts del laboratorio están confirmados activos: {0}.',
    },
    'Only {0}/3 hosts confirmed up. Run host discovery (nmap -sn / ping / theharvester).': {
        'fr': "Seulement {0}/3 hôtes confirmés actifs. Lancez la découverte d'hôtes (nmap -sn / ping / theharvester).",
        'es': 'Solo {0}/3 hosts confirmados activos. Ejecuta el descubrimiento de hosts (nmap -sn / ping / theharvester).',
    },
    'Port scan recorded on all 3 hosts: {0}.': {
        'fr': 'Scan de ports enregistré sur les 3 hôtes : {0}.',
        'es': 'Escaneo de puertos registrado en los 3 hosts: {0}.',
    },
    'No port data for: {0}. Run nmap against each host.': {
        'fr': 'Aucune donnée de port pour : {0}. Lancez nmap contre chaque hôte.',
        'es': 'Sin datos de puertos para: {0}. Ejecuta nmap contra cada host.',
    },
    'Service/version details captured for {0} services.': {
        'fr': 'Détails service/version capturés pour {0} services.',
        'es': 'Detalles de servicio/versión capturados para {0} servicios.',
    },
    'No version detail recorded yet. Run nmap -sV against a host.': {
        'fr': 'Aucun détail de version enregistré pour le moment. Lancez nmap -sV contre un hôte.',
        'es': 'Aún no hay detalle de versión registrado. Ejecuta nmap -sV contra un host.',
    },
    'Both attack surfaces researched: Apache RCE and SMB null session.': {
        'fr': "Les deux surfaces d'attaque sont recherchées : RCE Apache et session nulle SMB.",
        'es': 'Ambas superficies de ataque investigadas: RCE de Apache y sesión nula SMB.',
    },
    'Apache 2.4.49': {
        'fr': 'Apache 2.4.49',
        'es': 'Apache 2.4.49',
    },
    'Research missing for: {0}. Use searchsploit.': {
        'fr': 'Recherche manquante pour : {0}. Utilisez searchsploit.',
        'es': 'Falta investigación para: {0}. Usa searchsploit.',
    },
    'SIMULATED exploitation succeeded via {0} on {1}.': {
        'fr': 'Exploitation SIMULÉE réussie via {0} sur {1}.',
        'es': 'Explotación SIMULADA exitosa vía {0} en {1}.',
    },
    'No simulated exploitation recorded. Use msfconsole: use / set RHOSTS / run.': {
        'fr': 'Aucune exploitation simulée enregistrée. Utilisez msfconsole : use / set RHOSTS / run.',
        'es': 'Sin explotación simulada registrada. Usa msfconsole: use / set RHOSTS / run.',
    },
    'Post-exploitation complete: SYSTEM-level access confirmed and credential material dumped (simulated).': {
        'fr': "Post-exploitation terminée : accès de niveau SYSTEM confirmé et matériel d'identification extrait (simulé).",
        'es': 'Postexplotación completa: acceso de nivel SYSTEM confirmado y material de credenciales volcado (simulado).',
    },
    'Post-exploitation incomplete: confirm SYSTEM access (whoami) and dump hashes (hashdump).': {
        'fr': "Post-exploitation incomplète : confirmez l'accès SYSTEM (whoami) et extrayez les hash (hashdump).",
        'es': 'Postexplotación incompleta: confirma el acceso SYSTEM (whoami) y vuelca los hashes (hashdump).',
    },
    'Findings report generated: scope, hosts, ports, vulnerabilities, exploitation, recommendations.': {
        'fr': 'Rapport de constats généré : périmètre, hôtes, ports, vulnérabilités, exploitation, recommandations.',
        'es': 'Informe de hallazgos generado: alcance, hosts, puertos, vulnerabilidades, explotación, recomendaciones.',
    },
    'No report yet. Run `report generate`.': {
        'fr': 'Pas encore de rapport. Lancez `report generate`.',
        'es': 'Aún no hay informe. Ejecuta `report generate`.',
    },
    # ---- definitions/terraform_aws.py ----
    'AWS provider configured with a pinned version and the offline skip stanza (attested).': {
        'fr': 'Fournisseur AWS configuré avec une version épinglée et la stanza skip hors ligne (attesté).',
        'es': 'Proveedor AWS configurado con versión fijada y la stanza skip sin conexión (atestiguado).',
    },
    'a provider "aws" block': {
        'fr': 'un bloc provider "aws"',
        'es': 'un bloque provider "aws"',
    },
    'a required_providers block pinning the AWS provider version': {
        'fr': 'un bloc required_providers épinglant la version du fournisseur AWS',
        'es': 'un bloque required_providers que fije la versión del proveedor AWS',
    },
    'source = "hashicorp/aws" in required_providers': {
        'fr': 'source = "hashicorp/aws" dans required_providers',
        'es': 'source = "hashicorp/aws" en required_providers',
    },
    '{0} = true (offline skip stanza — without it, plan tries to validate the dummy credentials against AWS)': {
        'fr': '{0} = true (stanza skip hors ligne — sans elle, plan essaie de valider les faux identifiants contre AWS)',
        'es': '{0} = true (stanza skip sin conexión: sin ella, plan intenta validar las credenciales ficticias contra AWS)',
    },
    'AWS provider configured with a pinned version and the offline skip stanza.': {
        'fr': 'Fournisseur AWS configuré avec une version épinglée et la stanza skip hors ligne.',
        'es': 'Proveedor AWS configurado con versión fijada y la stanza skip sin conexión.',
    },
    'provider.tf still needs: {0}.': {
        'fr': 'provider.tf a encore besoin de : {0}.',
        'es': 'provider.tf aún necesita: {0}.',
    },
    'VPC with 2 subnets defined and linked (attested).': {
        'fr': 'VPC avec 2 sous-réseaux définis et liés (attesté).',
        'es': 'VPC con 2 subredes definidas y enlazadas (atestiguado).',
    },
    'No resource "aws_vpc" block found. Define the VPC first.': {
        'fr': 'Aucun bloc resource "aws_vpc" trouvé. Définissez d\'abord le VPC.',
        'es': 'No se encontró ningún bloque resource "aws_vpc". Define primero la VPC.',
    },
    'Found {0} aws_subnet resource(s); define at least 2 (one per AZ).': {
        'fr': '{0} ressource(s) aws_subnet trouvée(s) ; définissez-en au moins 2 (une par AZ).',
        'es': 'Se encontraron {0} recurso(s) aws_subnet; define al menos 2 (una por AZ).',
    },
    'Subnets must reference the VPC: vpc_id = aws_vpc.<name>.id.': {
        'fr': 'Les sous-réseaux doivent référencer le VPC : vpc_id = aws_vpc.<name>.id.',
        'es': 'Las subredes deben referenciar la VPC: vpc_id = aws_vpc.<name>.id.',
    },
    'VPC with 2 subnets defined and linked.': {
        'fr': 'VPC avec 2 sous-réseaux définis et liés.',
        'es': 'VPC con 2 subredes definidas y enlazadas.',
    },
    'EC2 instance with user_data and security group defined (attested).': {
        'fr': 'Instance EC2 avec user_data et groupe de sécurité définie (attesté).',
        'es': 'Instancia EC2 con user_data y grupo de seguridad definida (atestiguado).',
    },
    'No resource "aws_instance" block found.': {
        'fr': 'Aucun bloc resource "aws_instance" trouvé.',
        'es': 'No se encontró ningún bloque resource "aws_instance".',
    },
    'user_data (bootstrap script)': {
        'fr': "user_data (script d'amorçage)",
        'es': 'user_data (script de arranque)',
    },
    'an aws_security_group for the instance': {
        'fr': "un aws_security_group pour l'instance",
        'es': 'un aws_security_group para la instancia',
    },
    'an ami argument': {
        'fr': 'un argument ami',
        'es': 'un argumento ami',
    },
    'EC2 definition still needs: {0}.': {
        'fr': 'La définition EC2 a encore besoin de : {0}.',
        'es': 'La definición EC2 aún necesita: {0}.',
    },
    'EC2 instance with user_data and security group defined.': {
        'fr': 'Instance EC2 avec user_data et groupe de sécurité définie.',
        'es': 'Instancia EC2 con user_data y grupo de seguridad definida.',
    },
    'Variables declared and referenced; S3 bucket and IAM role defined (attested).': {
        'fr': 'Variables déclarées et référencées ; bucket S3 et rôle IAM définis (attesté).',
        'es': 'Variables declaradas y referenciadas; bucket S3 y rol IAM definidos (atestiguado).',
    },
    'at least one variable block (e.g. variable "bucket_name")': {
        'fr': 'au moins un bloc variable (par ex. variable "bucket_name")',
        'es': 'al menos un bloque variable (p. ej. variable "bucket_name")',
    },
    'a resource "aws_s3_bucket" block': {
        'fr': 'un bloc resource "aws_s3_bucket"',
        'es': 'un bloque resource "aws_s3_bucket"',
    },
    'a resource "aws_iam_role" block': {
        'fr': 'un bloc resource "aws_iam_role"',
        'es': 'un bloque resource "aws_iam_role"',
    },
    'Still needed: {0}.': {
        'fr': 'Encore nécessaire : {0}.',
        'es': 'Aún se necesita: {0}.',
    },
    'You declared variables but never used var.<name> anywhere. Reference one.': {
        'fr': 'Vous avez déclaré des variables sans jamais utiliser var.<name>. Référencez-en une.',
        'es': 'Declaraste variables pero nunca usaste var.<name> en ninguna parte. Referencia una.',
    },
    'Variables declared and referenced; S3 bucket and IAM role defined.': {
        'fr': 'Variables déclarées et référencées ; bucket S3 et rôle IAM définis.',
        'es': 'Variables declaradas y referenciadas; bucket S3 y rol IAM definidos.',
    },
    'RDS instance defined and outputs exposing its attributes (attested).': {
        'fr': 'Instance RDS définie et sorties exposant ses attributs (attesté).',
        'es': 'Instancia RDS definida y salidas que exponen sus atributos (atestiguado).',
    },
    'No resource "aws_db_instance" block found.': {
        'fr': 'Aucun bloc resource "aws_db_instance" trouvé.',
        'es': 'No se encontró ningún bloque resource "aws_db_instance".',
    },
    'No output blocks found. Expose at least one value (e.g. the DB endpoint).': {
        'fr': 'Aucun bloc output trouvé. Exposez au moins une valeur (par ex. le point de terminaison de la base de données).',
        'es': 'No se encontraron bloques output. Expón al menos un valor (p. ej. el endpoint de la base de datos).',
    },
    'Output blocks need a value argument: output "name" { value = ... }.': {
        'fr': 'Les blocs output ont besoin d\'un argument value : output "name" { value = ... }.',
        'es': 'Los bloques output necesitan un argumento value: output "name" { value = ... }.',
    },
    'RDS instance defined and outputs exposing its attributes.': {
        'fr': 'Instance RDS définie et sorties exposant ses attributs.',
        'es': 'Instancia RDS definida y salidas que exponen sus atributos.',
    },
    'Module wired with a source (attested).': {
        'fr': 'Module câblé avec une source (attesté).',
        'es': 'Módulo conectado con una fuente (atestiguado).',
    },
    'No module block found. Add: module "<name>" { source = "./modules/<name>" ... }.': {
        'fr': 'Aucun bloc module trouvé. Ajoutez : module "<name>" { source = "./modules/<name>" ... }.',
        'es': 'No se encontró ningún bloque module. Añade: module "<name>" { source = "./modules/<name>" ... }.',
    },
    'Module blocks require a source argument.': {
        'fr': 'Les blocs module exigent un argument source.',
        'es': 'Los bloques module requieren un argumento source.',
    },
    'Module "{0}" wired with a source.': {
        'fr': 'Module "{0}" câblé avec une source.',
        'es': 'Módulo "{0}" conectado con una fuente.',
    },
    'Remote S3 backend configured for shared state (attested).': {
        'fr': "Backend S3 distant configuré pour l'état partagé (attesté).",
        'es': 'Backend S3 remoto configurado para el estado compartido (atestiguado).',
    },
    'No backend "s3" block found. Add terraform { backend "s3" { ... } }.': {
        'fr': 'Aucun bloc backend "s3" trouvé. Ajoutez terraform { backend "s3" { ... } }.',
        'es': 'No se encontró ningún bloque backend "s3". Añade terraform { backend "s3" { ... } }.',
    },
    'S3 backend needs a {0} argument.': {
        'fr': "Le backend S3 a besoin d'un argument {0}.",
        'es': 'El backend S3 necesita un argumento {0}.',
    },
    'S3 backend needs {0} = true (offline skip stanza — without it, init tries to validate against AWS).': {
        'fr': 'Le backend S3 a besoin de {0} = true (stanza skip hors ligne — sans elle, init essaie de valider contre AWS).',
        'es': 'El backend S3 necesita {0} = true (stanza skip sin conexión: sin ella, init intenta validar contra AWS).',
    },
    'Remote S3 backend configured for shared state.': {
        'fr': "Backend S3 distant configuré pour l'état partagé.",
        'es': 'Backend S3 remoto configurado para el estado compartido.',
    },
    'Workspace created and used in configuration (attested).': {
        'fr': 'Workspace créé et utilisé dans la configuration (attesté).',
        'es': 'Workspace creado y usado en la configuración (atestiguado).',
    },
    'Create a workspace first: terraform workspace new <name>.': {
        'fr': "Créez d'abord un workspace : terraform workspace new <name>.",
        'es': 'Crea primero un workspace: terraform workspace new <name>.',
    },
    'Reference terraform.workspace in your HCL (e.g. lookup(var.map, terraform.workspace)).': {
        'fr': 'Référencez terraform.workspace dans votre HCL (par ex. lookup(var.map, terraform.workspace)).',
        'es': 'Referencia terraform.workspace en tu HCL (p. ej. lookup(var.map, terraform.workspace)).',
    },
    'Workspace "{0}" created and used in configuration.': {
        'fr': 'Workspace "{0}" créé et utilisé dans la configuration.',
        'es': 'Workspace "{0}" creado y usado en la configuración.',
    },
    'Data source reads existing infrastructure (attested).': {
        'fr': "La source de données lit l'infrastructure existante (attesté).",
        'es': 'La fuente de datos lee la infraestructura existente (atestiguado).',
    },
    'No data block found. Add e.g. data "aws_ami" "ubuntu" { ... }.': {
        'fr': 'Aucun bloc data trouvé. Ajoutez par ex. data "aws_ami" "ubuntu" { ... }.',
        'es': 'No se encontró ningún bloque data. Añade p. ej. data "aws_ami" "ubuntu" { ... }.',
    },
    'Data source data.{0}.{1} reads existing infrastructure.': {
        'fr': "La source de données data.{0}.{1} lit l'infrastructure existante.",
        'es': 'La fuente de datos data.{0}.{1} lee la infraestructura existente.',
    },
    'Three-tier architecture (ALB -> ASG -> RDS) defined and plan reviewed (attested).': {
        'fr': 'Architecture à trois niveaux (ALB -> ASG -> RDS) définie et plan examiné (attesté).',
        'es': 'Arquitectura de tres niveles (ALB -> ASG -> RDS) definida y plan revisado (atestiguado).',
    },
    'an Application Load Balancer (aws_lb)': {
        'fr': 'un Application Load Balancer (aws_lb)',
        'es': 'un Application Load Balancer (aws_lb)',
    },
    'an Auto Scaling group (aws_autoscaling_group)': {
        'fr': 'un groupe Auto Scaling (aws_autoscaling_group)',
        'es': 'un grupo Auto Scaling (aws_autoscaling_group)',
    },
    'an RDS database (aws_db_instance)': {
        'fr': 'une base de données RDS (aws_db_instance)',
        'es': 'una base de datos RDS (aws_db_instance)',
    },
    'Three-tier capstone still needs: {0}.': {
        'fr': 'Le capstone à trois niveaux a encore besoin de : {0}.',
        'es': 'El capstone de tres niveles aún necesita: {0}.',
    },
    'Configuration complete — now save and review the plan: terraform plan -out=tfplan. (No AWS API in the sandbox: the capstone stops at the reviewed plan, never a live apply.)': {
        'fr': "Configuration terminée — enregistrez et examinez maintenant le plan : terraform plan -out=tfplan. (Aucune API AWS dans le bac à sable : le capstone s'arrête au plan examiné, jamais un apply réel.)",
        'es': 'Configuración completa: ahora guarda y revisa el plan: terraform plan -out=tfplan. (Sin API de AWS en el entorno aislado: el capstone se detiene en el plan revisado, nunca un apply real.)',
    },
    'Three-tier architecture (ALB -> ASG -> RDS) defined and plan saved for review.': {
        'fr': 'Architecture à trois niveaux (ALB -> ASG -> RDS) définie et plan enregistré pour examen.',
        'es': 'Arquitectura de tres niveles (ALB -> ASG -> RDS) definida y plan guardado para revisión.',
    },
    # ---- definitions/terraform_azure.py ----
    'a provider "azurerm" block': {
        'fr': 'un bloc provider "azurerm"',
        'es': 'un bloque provider "azurerm"',
    },
    'a required_providers block pinning the azurerm version': {
        'fr': 'un bloc required_providers épinglant la version azurerm',
        'es': 'un bloque required_providers que fije la versión de azurerm',
    },
    'source = "hashicorp/azurerm" in required_providers': {
        'fr': 'source = "hashicorp/azurerm" dans required_providers',
        'es': 'source = "hashicorp/azurerm" en required_providers',
    },
    'a features {} block inside provider "azurerm" (required by the provider)': {
        'fr': 'un bloc features {} dans provider "azurerm" (requis par le fournisseur)',
        'es': 'un bloque features {} dentro de provider "azurerm" (requerido por el proveedor)',
    },
    'azurerm provider configured with a pinned version.': {
        'fr': 'Fournisseur azurerm configuré avec une version épinglée.',
        'es': 'Proveedor azurerm configurado con versión fijada.',
    },
    'No resource "azurerm_resource_group" block found. Every Azure resource needs a group.': {
        'fr': 'Aucun bloc resource "azurerm_resource_group" trouvé. Chaque ressource Azure a besoin d\'un groupe.',
        'es': 'No se encontró ningún bloque resource "azurerm_resource_group". Todo recurso de Azure necesita un grupo.',
    },
    'an azurerm_virtual_network': {
        'fr': 'un azurerm_virtual_network',
        'es': 'un azurerm_virtual_network',
    },
    'address_space on the VNet (a LIST, e.g. ["10.1.0.0/16"])': {
        'fr': 'address_space sur le VNet (une LISTE, par ex. ["10.1.0.0/16"])',
        'es': 'address_space en la VNet (una LISTA, p. ej. ["10.1.0.0/16"])',
    },
    'an azurerm_subnet (separate resource in Azure)': {
        'fr': 'un azurerm_subnet (ressource séparée dans Azure)',
        'es': 'un azurerm_subnet (recurso separado en Azure)',
    },
    'address_prefixes on the subnet': {
        'fr': 'address_prefixes sur le sous-réseau',
        'es': 'address_prefixes en la subred',
    },
    'Network still needs: {0}.': {
        'fr': 'Le réseau a encore besoin de : {0}.',
        'es': 'La red aún necesita: {0}.',
    },
    'Link the subnet to the VNet: virtual_network_name = azurerm_virtual_network.<name>.name.': {
        'fr': 'Liez le sous-réseau au VNet : virtual_network_name = azurerm_virtual_network.<name>.name.',
        'es': 'Enlaza la subred a la VNet: virtual_network_name = azurerm_virtual_network.<name>.name.',
    },
    'Resource group, VNet and subnet defined and linked.': {
        'fr': 'Groupe de ressources, VNet et sous-réseau définis et liés.',
        'es': 'Grupo de recursos, VNet y subred definidos y enlazados.',
    },
    'No resource "azurerm_linux_virtual_machine" block found.': {
        'fr': 'Aucun bloc resource "azurerm_linux_virtual_machine" trouvé.',
        'es': 'No se encontró ningún bloque resource "azurerm_linux_virtual_machine".',
    },
    'a size argument (e.g. "Standard_B1s")': {
        'fr': 'un argument size (par ex. "Standard_B1s")',
        'es': 'un argumento size (p. ej. "Standard_B1s")',
    },
    'an admin_ssh_key block (key-based login, no passwords)': {
        'fr': 'un bloc admin_ssh_key (connexion par clé, pas de mots de passe)',
        'es': 'un bloque admin_ssh_key (inicio de sesión con clave, sin contraseñas)',
    },
    'network_interface_ids (VMs attach via a NIC, never directly to a subnet)': {
        'fr': "network_interface_ids (les VM s'attachent via une NIC, jamais directement à un sous-réseau)",
        'es': 'network_interface_ids (las VM se conectan vía una NIC, nunca directamente a una subred)',
    },
    'VM definition still needs: {0}.': {
        'fr': 'La définition de la VM a encore besoin de : {0}.',
        'es': 'La definición de la VM aún necesita: {0}.',
    },
    'No resource "azurerm_network_security_group" block found.': {
        'fr': 'Aucun bloc resource "azurerm_network_security_group" trouvé.',
        'es': 'No se encontró ningún bloque resource "azurerm_network_security_group".',
    },
    'The NSG has no security_rule blocks. Add at least an HTTP allow rule.': {
        'fr': "Le NSG n'a aucun bloc security_rule. Ajoutez au moins une règle d'autorisation HTTP.",
        'es': 'El NSG no tiene bloques security_rule. Añade al menos una regla que permita HTTP.',
    },
    'SECURITY: an SSH rule allows port 22 from 0.0.0.0/0. Restrict source_address_prefix to your corporate range (e.g. "10.0.0.0/8").': {
        'fr': 'SÉCURITÉ : une règle SSH autorise le port 22 depuis 0.0.0.0/0. Limitez source_address_prefix à votre plage d\'entreprise (par ex. "10.0.0.0/8").',
        'es': 'SEGURIDAD: una regla SSH permite el puerto 22 desde 0.0.0.0/0. Restringe source_address_prefix a tu rango corporativo (p. ej. "10.0.0.0/8").',
    },
    'The NSG is defined but not attached to anything. Add an azurerm_subnet_network_security_group_association resource.': {
        'fr': 'Le NSG est défini mais attaché à rien. Ajoutez une ressource azurerm_subnet_network_security_group_association.',
        'es': 'El NSG está definido pero no está asociado a nada. Añade un recurso azurerm_subnet_network_security_group_association.',
    },
    'Linux VM (SSH key auth, NIC-attached) behind a least-privilege NSG.': {
        'fr': 'VM Linux (authentification par clé SSH, attachée via NIC) derrière un NSG au moindre privilège.',
        'es': 'VM Linux (autenticación con clave SSH, conectada vía NIC) tras un NSG de mínimo privilegio.',
    },
    'No resource "azurerm_storage_account" block found.': {
        'fr': 'Aucun bloc resource "azurerm_storage_account" trouvé.',
        'es': 'No se encontró ningún bloque resource "azurerm_storage_account".',
    },
    'account_tier (Standard or Premium)': {
        'fr': 'account_tier (Standard ou Premium)',
        'es': 'account_tier (Standard o Premium)',
    },
    'account_replication_type (LRS/ZRS/GRS/RA-GRS)': {
        'fr': 'account_replication_type (LRS/ZRS/GRS/RA-GRS)',
        'es': 'account_replication_type (LRS/ZRS/GRS/RA-GRS)',
    },
    'min_tls_version (harden to "TLS1_2")': {
        'fr': 'min_tls_version (durcir à "TLS1_2")',
        'es': 'min_tls_version (endurecer a "TLS1_2")',
    },
    'Storage account still needs: {0}.': {
        'fr': 'Le compte de stockage a encore besoin de : {0}.',
        'es': 'La cuenta de almacenamiento aún necesita: {0}.',
    },
    'Storage account name "{0}" is invalid: Azure requires 3-24 chars, lowercase letters and numbers only, globally unique.': {
        'fr': 'Le nom de compte de stockage "{0}" est invalide : Azure exige 3 à 24 caractères, lettres minuscules et chiffres seulement, globalement unique.',
        'es': 'El nombre de cuenta de almacenamiento "{0}" no es válido: Azure exige de 3 a 24 caracteres, solo letras minúsculas y números, único a nivel global.',
    },
    'Storage account defined with hardened TLS and valid naming.': {
        'fr': 'Compte de stockage défini avec TLS durci et nommage valide.',
        'es': 'Cuenta de almacenamiento definida con TLS endurecido y nombre válido.',
    },
    'Found {0} variable block(s); declare at least 2 in variables.tf.': {
        'fr': '{0} bloc(s) variable trouvé(s) ; déclarez-en au moins 2 dans variables.tf.',
        'es': 'Se encontraron {0} bloque(s) variable; declara al menos 2 en variables.tf.',
    },
    'type declarations on your variables': {
        'fr': 'déclarations de type sur vos variables',
        'es': 'declaraciones de tipo en tus variables',
    },
    'description on your variables (documents the interface)': {
        'fr': "description sur vos variables (documente l'interface)",
        'es': 'description en tus variables (documenta la interfaz)',
    },
    'sensitive = true on the secret variable (e.g. the DB password)': {
        'fr': 'sensitive = true sur la variable secrète (par ex. le mot de passe de la base de données)',
        'es': 'sensitive = true en la variable secreta (p. ej. la contraseña de la base de datos)',
    },
    'a locals block (for DRY computed values like common_tags)': {
        'fr': 'un bloc locals (pour des valeurs calculées DRY comme common_tags)',
        'es': 'un bloque locals (para valores calculados DRY como common_tags)',
    },
    'variables.tf still needs: {0}.': {
        'fr': 'variables.tf a encore besoin de : {0}.',
        'es': 'variables.tf aún necesita: {0}.',
    },
    'You declared variables but barely use them: reference at least two as var.<name>.': {
        'fr': 'Vous avez déclaré des variables mais vous les utilisez à peine : référencez-en au moins deux comme var.<name>.',
        'es': 'Declaraste variables pero apenas las usas: referencia al menos dos como var.<name>.',
    },
    'Variables typed, described, validated; secrets marked sensitive; locals in use.': {
        'fr': 'Variables typées, décrites, validées ; secrets marqués sensitive ; locals en usage.',
        'es': 'Variables tipadas, descritas, validadas; secretos marcados sensitive; locals en uso.',
    },
    'Output "{0}" has no value argument: output "name" { value = ... }.': {
        'fr': 'Output "{0}" n\'a pas d\'argument value : output "name" { value = ... }.',
        'es': 'Output "{0}" no tiene argumento value: output "name" { value = ... }.',
    },
    'Found {0} output block(s) with values; write at least 2 in outputs.tf.': {
        'fr': '{0} bloc(s) output avec valeurs trouvé(s) ; écrivez-en au moins 2 dans outputs.tf.',
        'es': 'Se encontraron {0} bloque(s) output con valores; escribe al menos 2 en outputs.tf.',
    },
    '{0} outputs exposing post-apply values.': {
        'fr': '{0} sorties exposant les valeurs post-apply.',
        'es': '{0} salidas que exponen valores post-apply.',
    },
    'azurerm remote backend configured (detected at init).': {
        'fr': "Backend distant azurerm configuré (détecté à l'init).",
        'es': 'Backend remoto azurerm configurado (detectado en init).',
    },
    'No backend "azurerm" block found. Add terraform { backend "azurerm" { ... } }.': {
        'fr': 'Aucun bloc backend "azurerm" trouvé. Ajoutez terraform { backend "azurerm" { ... } }.',
        'es': 'No se encontró ningún bloque backend "azurerm". Añade terraform { backend "azurerm" { ... } }.',
    },
    'azurerm backend still needs: {0}.': {
        'fr': 'Le backend azurerm a encore besoin de : {0}.',
        'es': 'El backend azurerm aún necesita: {0}.',
    },
    'Remote state backend (Azure Blob Storage) configured.': {
        'fr': "Backend d'état distant (Azure Blob Storage) configuré.",
        'es': 'Backend de estado remoto (Azure Blob Storage) configurado.',
    },
    'Nothing deployed yet. Run terraform apply to provision the stack.': {
        'fr': 'Rien de déployé pour le moment. Lancez terraform apply pour provisionner la pile.',
        'es': 'Aún no hay nada desplegado. Ejecuta terraform apply para aprovisionar la pila.',
    },
    'Deployed state is missing: {0}. Apply the full configuration.': {
        'fr': "L'état déployé manque : {0}. Appliquez la configuration complète.",
        'es': 'Al estado desplegado le falta: {0}. Aplica la configuración completa.',
    },
    'Full Azure stack deployed: {0} resources in state.': {
        'fr': "Pile Azure complète déployée : {0} ressources dans l'état.",
        'es': 'Pila completa de Azure desplegada: {0} recursos en el estado.',
    },
    # ---- definitions/terraform_fundamentals.py ----
    'You reviewed the infrastructure definition.': {
        'fr': "Vous avez examiné la définition de l'infrastructure.",
        'es': 'Revisaste la definición de la infraestructura.',
    },
    'Read the configuration first (cat main.tf).': {
        'fr': "Lisez d'abord la configuration (cat main.tf).",
        'es': 'Lee primero la configuración (cat main.tf).',
    },
    'terraform init': {
        'fr': 'terraform init',
        'es': 'terraform init',
    },
    'terraform validate': {
        'fr': 'terraform validate',
        'es': 'terraform validate',
    },
    'Working directory initialized and configuration validated.': {
        'fr': 'Répertoire de travail initialisé et configuration validée.',
        'es': 'Directorio de trabajo inicializado y configuración validada.',
    },
    'Execution plan saved to {0}.': {
        'fr': "Plan d'exécution enregistré dans {0}.",
        'es': 'Plan de ejecución guardado en {0}.',
    },
    'Save an execution plan with terraform plan -out=<file>.': {
        'fr': "Enregistrez un plan d'exécution avec terraform plan -out=<file>.",
        'es': 'Guarda un plan de ejecución con terraform plan -out=<file>.',
    },
    'Applied: {0} resources provisioned.': {
        'fr': 'Appliqué : {0} ressources provisionnées.',
        'es': 'Aplicado: {0} recursos aprovisionados.',
    },
    'Apply the configuration (terraform apply).': {
        'fr': 'Appliquez la configuration (terraform apply).',
        'es': 'Aplica la configuración (terraform apply).',
    },
    'You inspected Terraform state and outputs.': {
        'fr': "Vous avez inspecté l'état et les sorties Terraform.",
        'es': 'Inspeccionaste el estado y las salidas de Terraform.',
    },
    'Inspect state (terraform state list) or outputs (terraform output).': {
        'fr': "Inspectez l'état (terraform state list) ou les sorties (terraform output).",
        'es': 'Inspecciona el estado (terraform state list) o las salidas (terraform output).',
    },
    'Variables configured ({0}) and workspace "{1}" created.': {
        'fr': 'Variables configurées ({0}) et workspace "{1}" créé.',
        'es': 'Variables configuradas ({0}) y workspace "{1}" creado.',
    },
    'override a variable explicitly (-var or export TF_VAR_<name>=<value>)': {
        'fr': 'remplacer une variable explicitement (-var ou export TF_VAR_<name>=<value>)',
        'es': 'sobrescribir una variable explícitamente (-var o export TF_VAR_<name>=<value>)',
    },
    'create a workspace (terraform workspace new <name>)': {
        'fr': 'créer un workspace (terraform workspace new <name>)',
        'es': 'crear un workspace (terraform workspace new <name>)',
    },
    'SSH ingress restricted to 10.0.0.0/8 and the change deployed.': {
        'fr': 'Ingress SSH limité à 10.0.0.0/8 et changement déployé.',
        'es': 'Ingreso SSH restringido a 10.0.0.0/8 y cambio desplegado.',
    },
    'Find the open SSH rule in main.tf and fix it (edit main.tf).': {
        'fr': 'Trouvez la règle SSH ouverte dans main.tf et corrigez-la (edit main.tf).',
        'es': 'Encuentra la regla SSH abierta en main.tf y corrígela (edit main.tf).',
    },
    'Deploy the fix: terraform plan to preview, then terraform apply.': {
        'fr': 'Déployez la correction : terraform plan pour prévisualiser, puis terraform apply.',
        'es': 'Despliega la corrección: terraform plan para previsualizar y luego terraform apply.',
    },
    'Infrastructure destroyed. Clean teardown complete.': {
        'fr': 'Infrastructure détruite. Démantèlement propre terminé.',
        'es': 'Infraestructura destruida. Desmantelamiento limpio completo.',
    },
    'Tear everything down (terraform destroy).': {
        'fr': 'Démantelez tout (terraform destroy).',
        'es': 'Desmantela todo (terraform destroy).',
    },
    # ---- definitions/terraform_gcp.py ----
    'Write versions.tf first: `write versions.tf`, paste the HCL, end with EOF.': {
        'fr': "Écrivez d'abord versions.tf : `write versions.tf`, collez le HCL, terminez par EOF.",
        'es': 'Escribe primero versions.tf: `write versions.tf`, pega el HCL, termina con EOF.',
    },
    'a terraform { } block': {
        'fr': 'un bloc terraform { }',
        'es': 'un bloque terraform { }',
    },
    'required_version': {
        'fr': 'required_version',
        'es': 'required_version',
    },
    'required_providers': {
        'fr': 'required_providers',
        'es': 'required_providers',
    },
    'google provider source = "hashicorp/google"': {
        'fr': 'source du fournisseur google = "hashicorp/google"',
        'es': 'source del proveedor google = "hashicorp/google"',
    },
    'a provider "google" block': {
        'fr': 'un bloc provider "google"',
        'es': 'un bloque provider "google"',
    },
    'project = var.project_id in the provider block': {
        'fr': 'project = var.project_id dans le bloc provider',
        'es': 'project = var.project_id en el bloque provider',
    },
    'region = var.region in the provider block': {
        'fr': 'region = var.region dans le bloc provider',
        'es': 'region = var.region en el bloque provider',
    },
    'versions.tf is missing: {0}.': {
        'fr': 'Il manque dans versions.tf : {0}.',
        'es': 'A versions.tf le falta: {0}.',
    },
    'Provider configured: terraform block pins the google provider, project/region wired to variables.': {
        'fr': 'Fournisseur configuré : le bloc terraform épingle le fournisseur google, project/region câblés aux variables.',
        'es': 'Proveedor configurado: el bloque terraform fija el proveedor google, project/region conectados a variables.',
    },
    'Write network.tf: `write network.tf`, paste the HCL, end with EOF.': {
        'fr': 'Écrivez network.tf : `write network.tf`, collez le HCL, terminez par EOF.',
        'es': 'Escribe network.tf: `write network.tf`, pega el HCL, termina con EOF.',
    },
    'resource "google_compute_network" "main"': {
        'fr': 'resource "google_compute_network" "main"',
        'es': 'resource "google_compute_network" "main"',
    },
    'auto_create_subnetworks = false (custom-mode VPC)': {
        'fr': 'auto_create_subnetworks = false (VPC en mode personnalisé)',
        'es': 'auto_create_subnetworks = false (VPC en modo personalizado)',
    },
    'resource "google_compute_subnetwork" "public_a"': {
        'fr': 'resource "google_compute_subnetwork" "public_a"',
        'es': 'resource "google_compute_subnetwork" "public_a"',
    },
    'resource "google_compute_subnetwork" "public_b"': {
        'fr': 'resource "google_compute_subnetwork" "public_b"',
        'es': 'resource "google_compute_subnetwork" "public_b"',
    },
    'both ip_cidr_range values (10.0.1.0/24 and 10.0.2.0/24)': {
        'fr': 'les deux valeurs ip_cidr_range (10.0.1.0/24 et 10.0.2.0/24)',
        'es': 'ambos valores ip_cidr_range (10.0.1.0/24 y 10.0.2.0/24)',
    },
    'subnetwork -> network reference (google_compute_network.main.id)': {
        'fr': 'référence subnetwork -> network (google_compute_network.main.id)',
        'es': 'referencia subnetwork -> network (google_compute_network.main.id)',
    },
    'network.tf is missing: {0}.': {
        'fr': 'Il manque dans network.tf : {0}.',
        'es': 'A network.tf le falta: {0}.',
    },
    'VPC network + two subnetworks defined with correct references.': {
        'fr': 'Réseau VPC + deux sous-réseaux définis avec les bonnes références.',
        'es': 'Red VPC + dos subredes definidas con las referencias correctas.',
    },
    'Write compute.tf: `write compute.tf`, paste the HCL, end with EOF.': {
        'fr': 'Écrivez compute.tf : `write compute.tf`, collez le HCL, terminez par EOF.',
        'es': 'Escribe compute.tf: `write compute.tf`, pega el HCL, termina con EOF.',
    },
    'resource "google_compute_instance" "web"': {
        'fr': 'resource "google_compute_instance" "web"',
        'es': 'resource "google_compute_instance" "web"',
    },
    'machine_type': {
        'fr': 'machine_type',
        'es': 'machine_type',
    },
    'a boot_disk block': {
        'fr': 'un bloc boot_disk',
        'es': 'un bloque boot_disk',
    },
    'initialize_params with an image': {
        'fr': 'initialize_params avec une image',
        'es': 'initialize_params con una imagen',
    },
    'a network_interface block': {
        'fr': 'un bloc network_interface',
        'es': 'un bloque network_interface',
    },
    'subnetwork reference (google_compute_subnetwork.public_a.id)': {
        'fr': 'référence au sous-réseau (google_compute_subnetwork.public_a.id)',
        'es': 'referencia a la subred (google_compute_subnetwork.public_a.id)',
    },
    'access_config (for the ephemeral public IP)': {
        'fr': "access_config (pour l'IP publique éphémère)",
        'es': 'access_config (para la IP pública efímera)',
    },
    'compute.tf is missing: {0}.': {
        'fr': 'Il manque dans compute.tf : {0}.',
        'es': 'A compute.tf le falta: {0}.',
    },
    'Compute Engine VM defined: boot disk, network interface, public IP.': {
        'fr': 'VM Compute Engine définie : disque de démarrage, interface réseau, IP publique.',
        'es': 'VM de Compute Engine definida: disco de arranque, interfaz de red, IP pública.',
    },
    'write storage.tf first': {
        'fr': "écrire d'abord storage.tf",
        'es': 'escribir primero storage.tf',
    },
    'resource "google_storage_bucket" "logs" in storage.tf': {
        'fr': 'resource "google_storage_bucket" "logs" dans storage.tf',
        'es': 'resource "google_storage_bucket" "logs" en storage.tf',
    },
    'versioning { enabled = true } in storage.tf': {
        'fr': 'versioning { enabled = true } dans storage.tf',
        'es': 'versioning { enabled = true } en storage.tf',
    },
    'write security.tf first': {
        'fr': "écrire d'abord security.tf",
        'es': 'escribir primero security.tf',
    },
    'resource "google_compute_firewall" "allow_http" in security.tf': {
        'fr': 'resource "google_compute_firewall" "allow_http" dans security.tf',
        'es': 'resource "google_compute_firewall" "allow_http" en security.tf',
    },
    'resource "google_compute_firewall" "allow_ssh" in security.tf': {
        'fr': 'resource "google_compute_firewall" "allow_ssh" dans security.tf',
        'es': 'resource "google_compute_firewall" "allow_ssh" en security.tf',
    },
    'resource "google_project_iam_binding" "log_viewer" in security.tf': {
        'fr': 'resource "google_project_iam_binding" "log_viewer" dans security.tf',
        'es': 'resource "google_project_iam_binding" "log_viewer" en security.tf',
    },
    'allow blocks with ports ["80"] and ["22"]': {
        'fr': 'blocs allow avec les ports ["80"] et ["22"]',
        'es': 'bloques allow con los puertos ["80"] y ["22"]',
    },
    'Missing: {0}.': {
        'fr': 'Manquant : {0}.',
        'es': 'Falta: {0}.',
    },
    'Storage bucket, firewall rules, and IAM binding defined.': {
        'fr': 'Bucket de stockage, règles de pare-feu et liaison IAM définis.',
        'es': 'Bucket de almacenamiento, reglas de cortafuegos y enlace IAM definidos.',
    },
    'write variables.tf first': {
        'fr': "écrire d'abord variables.tf",
        'es': 'escribir primero variables.tf',
    },
    'variable "{0}" in variables.tf': {
        'fr': 'variable "{0}" dans variables.tf',
        'es': 'variable "{0}" en variables.tf',
    },
    'default = "us-central1" for region': {
        'fr': 'default = "us-central1" pour region',
        'es': 'default = "us-central1" para region',
    },
    'write outputs.tf first': {
        'fr': "écrire d'abord outputs.tf",
        'es': 'escribir primero outputs.tf',
    },
    'output "{0}" in outputs.tf': {
        'fr': 'output "{0}" dans outputs.tf',
        'es': 'output "{0}" en outputs.tf',
    },
    'Variables parameterized and outputs exposed.': {
        'fr': 'Variables paramétrées et sorties exposées.',
        'es': 'Variables parametrizadas y salidas expuestas.',
    },
    'Run terraform init first (downloads the google provider).': {
        'fr': "Lancez d'abord terraform init (télécharge le fournisseur google).",
        'es': 'Ejecuta primero terraform init (descarga el proveedor google).',
    },
    'Run terraform validate to check your HCL.': {
        'fr': 'Lancez terraform validate pour vérifier votre HCL.',
        'es': 'Ejecuta terraform validate para comprobar tu HCL.',
    },
    'Save a plan: terraform plan -out=tfplan.': {
        'fr': 'Enregistrez un plan : terraform plan -out=tfplan.',
        'es': 'Guarda un plan: terraform plan -out=tfplan.',
    },
    'Applied: {0} GCP resources provisioned.': {
        'fr': 'Appliqué : {0} ressources GCP provisionnées.',
        'es': 'Aplicado: {0} recursos GCP aprovisionados.',
    },
    'Apply the saved plan: terraform apply tfplan.': {
        'fr': 'Appliquez le plan enregistré : terraform apply tfplan.',
        'es': 'Aplica el plan guardado: terraform apply tfplan.',
    },
    'The allow_ssh firewall rule still allows 0.0.0.0/0. Rewrite security.tf with SSH restricted (e.g. 10.0.0.0/8), then plan + apply.': {
        'fr': 'La règle de pare-feu allow_ssh autorise encore 0.0.0.0/0. Réécrivez security.tf avec SSH limité (par ex. 10.0.0.0/8), puis plan + apply.',
        'es': 'La regla de cortafuegos allow_ssh sigue permitiendo 0.0.0.0/0. Reescribe security.tf con SSH restringido (p. ej. 10.0.0.0/8) y luego plan + apply.',
    },
    'security.tf should still contain the allow_ssh rule - just with restricted source_ranges.': {
        'fr': 'security.tf devrait encore contenir la règle allow_ssh — juste avec des source_ranges limités.',
        'es': 'security.tf debería seguir conteniendo la regla allow_ssh, solo con source_ranges restringidos.',
    },
    'SSH firewall rule restricted and redeployed.': {
        'fr': 'Règle de pare-feu SSH limitée et redéployée.',
        'es': 'Regla de cortafuegos SSH restringida y redesplegada.',
    },
    'Write backend.tf with the GCS backend block first.': {
        'fr': "Écrivez d'abord backend.tf avec le bloc backend GCS.",
        'es': 'Escribe primero backend.tf con el bloque backend GCS.',
    },
    'backend.tf needs a backend "gcs" block.': {
        'fr': 'backend.tf a besoin d\'un bloc backend "gcs".',
        'es': 'backend.tf necesita un bloque backend "gcs".',
    },
    'backend.tf needs the bucket = "road2cissp-tfstate" setting.': {
        'fr': 'backend.tf a besoin du réglage bucket = "road2cissp-tfstate".',
        'es': 'backend.tf necesita el ajuste bucket = "road2cissp-tfstate".',
    },
    'Tear everything down: terraform destroy.': {
        'fr': 'Démantelez tout : terraform destroy.',
        'es': 'Desmantela todo: terraform destroy.',
    },
    'Remote state configured (GCS backend) and infrastructure destroyed.': {
        'fr': 'État distant configuré (backend GCS) et infrastructure détruite.',
        'es': 'Estado remoto configurado (backend GCS) e infraestructura destruida.',
    },
    # ---- definitions/terraform_k8s_docker.py ----
    'read main.tf (cat main.tf)': {
        'fr': 'lire main.tf (cat main.tf)',
        'es': 'leer main.tf (cat main.tf)',
    },
    'Provider blocks reviewed; working directory initialized and validated.': {
        'fr': 'Blocs provider examinés ; répertoire de travail initialisé et validé.',
        'es': 'Bloques provider revisados; directorio de trabajo inicializado y validado.',
    },
    'k8s.tf contains the Deployment with a replicas setting.': {
        'fr': 'k8s.tf contient le Deployment avec un réglage replicas.',
        'es': 'k8s.tf contiene el Deployment con un ajuste replicas.',
    },
    'k8s.tf is missing: {0}. Write it with the `write` command.': {
        'fr': 'Il manque dans k8s.tf : {0}. Écrivez-le avec la commande `write`.',
        'es': 'A k8s.tf le falta: {0}. Escríbelo con el comando `write`.',
    },
    'Service and ConfigMap present with selector wiring.': {
        'fr': 'Service et ConfigMap présents avec le câblage du selector.',
        'es': 'Service y ConfigMap presentes con el cableado del selector.',
    },
    'k8s.tf is missing: {0}.': {
        'fr': 'Il manque dans k8s.tf : {0}.',
        'es': 'A k8s.tf le falta: {0}.',
    },
    'docker.tf defines the image and container.': {
        'fr': "docker.tf définit l'image et le conteneur.",
        'es': 'docker.tf define la imagen y el contenedor.',
    },
    'docker.tf is missing: {0}. Write it with the `write` command.': {
        'fr': 'Il manque dans docker.tf : {0}. Écrivez-le avec la commande `write`.',
        'es': 'A docker.tf le falta: {0}. Escríbelo con el comando `write`.',
    },
    'variables.tf needs variable blocks': {
        'fr': 'variables.tf a besoin de blocs variable',
        'es': 'variables.tf necesita bloques variable',
    },
    'outputs.tf needs output blocks': {
        'fr': 'outputs.tf a besoin de blocs output',
        'es': 'outputs.tf necesita bloques output',
    },
    'variables.tf and outputs.tf are written.': {
        'fr': 'variables.tf et outputs.tf sont écrits.',
        'es': 'variables.tf y outputs.tf están escritos.',
    },
    '{0}.': {
        'fr': '{0}.',
        'es': '{0}.',
    },
    'Applied: {0} resources provisioned across Kubernetes and Docker.': {
        'fr': 'Appliqué : {0} ressources provisionnées sur Kubernetes et Docker.',
        'es': 'Aplicado: {0} recursos aprovisionados en Kubernetes y Docker.',
    },
    'Scaled to {0} replicas and deployed the in-place update.': {
        'fr': "Mis à l'échelle à {0} réplicas et mise à jour sur place déployée.",
        'es': 'Escalado a {0} réplicas y actualización en sitio desplegada.',
    },
    'Edit k8s.tf: change replicas to 5 with the `write` command, then plan + apply.': {
        'fr': 'Modifiez k8s.tf : passez replicas à 5 avec la commande `write`, puis plan + apply.',
        'es': 'Edita k8s.tf: cambia replicas a 5 con el comando `write` y luego plan + apply.',
    },
    'Deploy the scale change: terraform plan to preview, then terraform apply.': {
        'fr': "Déployez le changement d'échelle : terraform plan pour prévisualiser, puis terraform apply.",
        'es': 'Despliega el cambio de escala: terraform plan para previsualizar y luego terraform apply.',
    },
    # ---- definitions/terraform_proxmox.py ----
    'versions.tf must declare the bpg/proxmox provider in required_providers': {
        'fr': 'versions.tf doit déclarer le fournisseur bpg/proxmox dans required_providers',
        'es': 'versions.tf debe declarar el proveedor bpg/proxmox en required_providers',
    },
    'versions.tf must contain a provider "proxmox" block (endpoint + api_token)': {
        'fr': 'versions.tf doit contenir un bloc provider "proxmox" (endpoint + api_token)',
        'es': 'versions.tf debe contener un bloque provider "proxmox" (endpoint + api_token)',
    },
    'the provider block must authenticate with api_token (never a hardcoded password)': {
        'fr': "le bloc provider doit s'authentifier avec api_token (jamais un mot de passe en dur)",
        'es': 'el bloque provider debe autenticarse con api_token (nunca una contraseña incrustada)',
    },
    'run terraform init to download the provider': {
        'fr': 'lancer terraform init pour télécharger le fournisseur',
        'es': 'ejecutar terraform init para descargar el proveedor',
    },
    'Proxmox provider not configured: {0}.': {
        'fr': 'Fournisseur Proxmox non configuré : {0}.',
        'es': 'Proveedor Proxmox no configurado: {0}.',
    },
    'bpg/proxmox provider declared, API token configured, init complete.': {
        'fr': 'Fournisseur bpg/proxmox déclaré, jeton API configuré, init terminé.',
        'es': 'Proveedor bpg/proxmox declarado, token API configurado, init completo.',
    },
    'main.tf must declare a proxmox_virtual_environment_vm resource': {
        'fr': 'main.tf doit déclarer une ressource proxmox_virtual_environment_vm',
        'es': 'main.tf debe declarar un recurso proxmox_virtual_environment_vm',
    },
    'the VM should clone from a cloud-init template (clone block)': {
        'fr': 'la VM devrait cloner depuis un modèle cloud-init (bloc clone)',
        'es': 'la VM debería clonarse desde una plantilla cloud-init (bloque clone)',
    },
    'the VM needs an initialization block (cloud-init: IP, user)': {
        'fr': "la VM a besoin d'un bloc initialization (cloud-init : IP, utilisateur)",
        'es': 'la VM necesita un bloque initialization (cloud-init: IP, usuario)',
    },
    'run terraform validate': {
        'fr': 'lancer terraform validate',
        'es': 'ejecutar terraform validate',
    },
    'run terraform apply to create the VM': {
        'fr': 'lancer terraform apply pour créer la VM',
        'es': 'ejecutar terraform apply para crear la VM',
    },
    'VM not deployed: {0}.': {
        'fr': 'VM non déployée : {0}.',
        'es': 'VM no desplegada: {0}.',
    },
    'VM declared in HCL (clone + cloud-init) and applied.': {
        'fr': 'VM déclarée en HCL (clone + cloud-init) et appliquée.',
        'es': 'VM declarada en HCL (clone + cloud-init) y aplicada.',
    },
    'main.tf must declare a proxmox_virtual_environment_container resource': {
        'fr': 'main.tf doit déclarer une ressource proxmox_virtual_environment_container',
        'es': 'main.tf debe declarar un recurso proxmox_virtual_environment_container',
    },
    'the container needs operating_system.template_file_id (an OS template archive)': {
        'fr': "le conteneur a besoin de operating_system.template_file_id (une archive de modèle d'OS)",
        'es': 'el contenedor necesita operating_system.template_file_id (un archivo de plantilla de SO)',
    },
    'set unprivileged = true (root in container != root on host)': {
        'fr': "définir unprivileged = true (root dans le conteneur != root sur l'hôte)",
        'es': 'definir unprivileged = true (root en el contenedor != root en el host)',
    },
    'main.tf should now manage the VM *and* the container': {
        'fr': 'main.tf devrait maintenant gérer la VM *et* le conteneur',
        'es': 'main.tf debería gestionar ahora la VM *y* el contenedor',
    },
    'run terraform apply to create the container': {
        'fr': 'lancer terraform apply pour créer le conteneur',
        'es': 'ejecutar terraform apply para crear el contenedor',
    },
    'Container not deployed: {0}.': {
        'fr': 'Conteneur non déployé : {0}.',
        'es': 'Contenedor no desplegado: {0}.',
    },
    'LXC container declared (unprivileged, OS template) and applied.': {
        'fr': "Conteneur LXC déclaré (non privilégié, modèle d'OS) et appliqué.",
        'es': 'Contenedor LXC declarado (sin privilegios, plantilla de SO) y aplicado.',
    },
    'variables.tf must declare variable "{0}"': {
        'fr': 'variables.tf doit déclarer variable "{0}"',
        'es': 'variables.tf debe declarar variable "{0}"',
    },
    'mark secrets sensitive = true (pve_api_token and passwords)': {
        'fr': 'marquer les secrets sensitive = true (pve_api_token et mots de passe)',
        'es': 'marcar los secretos sensitive = true (pve_api_token y contraseñas)',
    },
    'override a variable explicitly: terraform plan -var="pve_node=pve2" or export TF_VAR_pve_node=pve2': {
        'fr': 'remplacer une variable explicitement : terraform plan -var="pve_node=pve2" ou export TF_VAR_pve_node=pve2',
        'es': 'sobrescribir una variable explícitamente: terraform plan -var="pve_node=pve2" o export TF_VAR_pve_node=pve2',
    },
    'Variables not configured: {0}.': {
        'fr': 'Variables non configurées : {0}.',
        'es': 'Variables no configurées : {0}.',
    },
    'variables.tf declares typed, documented variables; override demonstrated.': {
        'fr': 'variables.tf déclare des variables typées et documentées ; remplacement démontré.',
        'es': 'variables.tf declara variables tipadas y documentadas; sobrescritura demostrada.',
    },
    'outputs.tf must declare at least one output block': {
        'fr': 'outputs.tf doit déclarer au moins un bloc output',
        'es': 'outputs.tf debe declarar al menos un bloque output',
    },
    'expose guest IPs via the ipv4_addresses attribute (needs the QEMU guest agent)': {
        'fr': "exposer les IP des invités via l'attribut ipv4_addresses (nécessite l'agent invité QEMU)",
        'es': 'exponer las IP de los invitados vía el atributo ipv4_addresses (necesita el agente invitado QEMU)',
    },
    'read the outputs: terraform output': {
        'fr': 'lire les sorties : terraform output',
        'es': 'leer las salidas: terraform output',
    },
    'Outputs not configured: {0}.': {
        'fr': 'Sorties non configurées : {0}.',
        'es': 'Salidas no configuradas: {0}.',
    },
    'outputs.tf exposes guest IPs; values read with terraform output.': {
        'fr': 'outputs.tf expose les IP des invités ; valeurs lues avec terraform output.',
        'es': 'outputs.tf expone las IP de los invitados; valores leídos con terraform output.',
    },
    'main.tf has no clone block to fix.': {
        'fr': "main.tf n'a aucun bloc clone à corriger.",
        'es': 'main.tf no tiene ningún bloque clone que corregir.',
    },
    'The clone block still requests a LINKED clone (full = false). Linked clones die with their template - Terraform-managed VMs must be full clones. Run: edit main.tf': {
        'fr': 'Le bloc clone demande encore un clone LIÉ (full = false). Les clones liés meurent avec leur modèle - les VM gérées par Terraform doivent être des clones complets. Lancez : edit main.tf',
        'es': 'El bloque clone sigue pidiendo un clon ENLAZADO (full = false). Los clones enlazados mueren con su plantilla: las VM gestionadas por Terraform deben ser clones completos. Ejecuta: edit main.tf',
    },
    'Clone fixed in config but not deployed: terraform plan to preview, then terraform apply.': {
        'fr': 'Clone corrigé dans la config mais non déployé : terraform plan pour prévisualiser, puis terraform apply.',
        'es': 'Clon corregido en la configuración pero no desplegado: terraform plan para previsualizar y luego terraform apply.',
    },
    'Clone block fixed to full = true and the change applied.': {
        'fr': 'Bloc clone corrigé à full = true et changement appliqué.',
        'es': 'Bloque clone corregido a full = true y cambio aplicado.',
    },
    "main.tf currently describes stage '{0}'. The homelab stack needs 2 VMs + 1 LXC (write main.tf --scaffold upgrades to the next stage), then terraform apply.": {
        'fr': "main.tf décrit actuellement l'étape '{0}'. La pile homelab a besoin de 2 VM + 1 LXC (write main.tf --scaffold passe à l'étape suivante), puis terraform apply.",
        'es': "main.tf describe actualmente la etapa '{0}'. La pila homelab necesita 2 VM + 1 LXC (write main.tf --scaffold sube a la siguiente etapa) y luego terraform apply.",
    },
    'Stack defined but not applied: terraform plan -out=tfplan, then terraform apply.': {
        'fr': 'Pile définie mais non appliquée : terraform plan -out=tfplan, puis terraform apply.',
        'es': 'Pila definida pero no aplicada: terraform plan -out=tfplan y luego terraform apply.',
    },
    'Homelab stack applied: 2 VMs + 1 LXC.': {
        'fr': 'Pile homelab appliquée : 2 VM + 1 LXC.',
        'es': 'Pila homelab aplicada: 2 VM + 1 LXC.',
    },
    'Nothing was ever applied - deploy the stack before destroying it.': {
        'fr': "Rien n'a jamais été appliqué - déployez la pile avant de la détruire.",
        'es': 'Nunca se aplicó nada: despliega la pila antes de destruirla.',
    },
    "Tear everything down: terraform destroy (confirm with 'yes').": {
        'fr': "Démantelez tout : terraform destroy (confirmez avec 'yes').",
        'es': "Desmantela todo: terraform destroy (confirma con 'yes').",
    },
    'All Proxmox guests destroyed; state is clean.': {
        'fr': "Tous les invités Proxmox détruits ; l'état est propre.",
        'es': 'Todos los invitados Proxmox destruidos; el estado está limpio.',
    },
    # ---- definitions/topology.py ----
    'All {0} required devices are on the board.': {
        'fr': 'Les {0} appareils requis sont sur le plateau.',
        'es': 'Los {0} dispositivos requeridos están en el tablero.',
    },
    'Add these devices to the board: {0}.': {
        'fr': 'Ajoutez ces appareils au plateau : {0}.',
        'es': 'Añade estos dispositivos al tablero: {0}.',
    },
    'Every required cable is connected.': {
        'fr': 'Chaque câble requis est connecté.',
        'es': 'Cada cable requerido está conectado.',
    },
    'Still need to cable: {0}.': {
        'fr': 'Il faut encore câbler : {0}.',
        'es': 'Aún hay que cablear: {0}.',
    },
    'No stray cables — the build matches the design exactly.': {
        'fr': 'Aucun câble parasite — la construction correspond exactement au design.',
        'es': 'Sin cables sobrantes: la construcción coincide exactamente con el diseño.',
    },
    'Remove the extra cable(s): {0}.': {
        'fr': 'Retirez le(s) câble(s) en trop : {0}.',
        'es': 'Retira el/los cable(s) extra: {0}.',
    },
    '{0} can reach {1} through the network.': {
        'fr': '{0} peut atteindre {1} à travers le réseau.',
        'es': '{0} puede llegar a {1} a través de la red.',
    },
    '{0} cannot reach {1} yet — trace a cabled path between them.': {
        'fr': '{0} ne peut pas encore atteindre {1} — tracez un chemin câblé entre eux.',
        'es': '{0} aún no puede llegar a {1}: traza un camino cableado entre ellos.',
    },
    "{0} and {1} aren't connected yet — build a path first.": {
        'fr': "{0} et {1} ne sont pas encore connectés — construisez d'abord un chemin.",
        'es': '{0} y {1} aún no están conectados: construye primero un camino.',
    },
    'Not fault-tolerant: cutting {0} isolates {1} from {2}. Add a second, independent path.': {
        'fr': 'Pas tolérant aux pannes : couper {0} isole {1} de {2}. Ajoutez un second chemin indépendant.',
        'es': 'No tolerante a fallos: cortar {0} aísla {1} de {2}. Añade un segundo camino independiente.',
    },
    'Fault-tolerant: {0} keeps reaching {1} even if any single cable is cut.': {
        'fr': "Tolérant aux pannes : {0} continue d'atteindre {1} même si n'importe quel câble unique est coupé.",
        'es': 'Tolerante a fallos: {0} sigue llegando a {1} aunque se corte cualquier cable único.',
    },
    'a router': {
        'fr': 'un routeur',
        'es': 'un router',
    },
    "{0} and {1} share a Layer-2 broadcast domain. Segment them so traffic between them must cross {2} — don't cable (or bridge) their switches together.": {
        'fr': '{0} et {1} partagent un domaine de diffusion de couche 2. Segmentez-les pour que le trafic entre eux doive traverser {2} — ne câblez pas (ou ne pontez pas) leurs commutateurs ensemble.',
        'es': '{0} y {1} comparten un dominio de difusión de capa 2. Segméntalos para que el tráfico entre ellos deba cruzar {2}: no cablees (ni puentees) sus conmutadores entre sí.',
    },
    '{0} and {1} are in separate broadcast domains — isolated at Layer 2.': {
        'fr': '{0} et {1} sont dans des domaines de diffusion séparés — isolés à la couche 2.',
        'es': '{0} y {1} están en dominios de difusión separados: aislados en la capa 2.',
    },
    'Nothing to connect.': {
        'fr': 'Rien à connecter.',
        'es': 'Nada que conectar.',
    },
    "Not one network yet: {0} can't reach {1}.": {
        'fr': 'Pas encore un seul réseau : {0} ne peut pas atteindre {1}.',
        'es': 'Aún no es una sola red: {0} no puede llegar a {1}.',
    },
    'Every device is part of one connected network.': {
        'fr': "Chaque appareil fait partie d'un seul réseau connecté.",
        'es': 'Cada dispositivo forma parte de una sola red conectada.',
    },
    "Switching loop: {0}–{1} closes a cycle. Without STP that's a broadcast storm — remove a link so the switches form a tree.": {
        'fr': "Boucle de commutation : {0}–{1} ferme un cycle. Sans STP, c'est une tempête de diffusion — retirez un lien pour que les commutateurs forment un arbre.",
        'es': 'Bucle de conmutación: {0}–{1} cierra un ciclo. Sin STP es una tormenta de difusión: retira un enlace para que los conmutadores formen un árbol.',
    },
    'Loop-free: the switched paths form a tree.': {
        'fr': 'Sans boucle : les chemins commutés forment un arbre.',
        'es': 'Sin bucles: los caminos conmutados forman un árbol.',
    },
    # ---- definitions/web_pentest.py ----
    'Web service identified on target.lab:8000.': {
        'fr': 'Service web identifié sur target.lab:8000.',
        'es': 'Servicio web identificado en target.lab:8000.',
    },
    'No web service recorded yet. Scan target.lab (nmap -Pn -sT target.lab).': {
        'fr': 'Aucun service web enregistré pour le moment. Scannez target.lab (nmap -Pn -sT target.lab).',
        'es': 'Aún no hay servicio web registrado. Escanea target.lab (nmap -Pn -sT target.lab).',
    },
    'SQLi auth bypass confirmed: logged in as admin without the password.': {
        'fr': "Contournement d'authentification SQLi confirmé : connecté en admin sans le mot de passe.",
        'es': 'Bypass de autenticación SQLi confirmado: sesión como admin sin la contraseña.',
    },
    'No admin auth bypass recorded. Try an SQLi payload at POST /login (username field).': {
        'fr': "Aucun contournement d'authentification admin enregistré. Essayez une charge SQLi à POST /login (champ username).",
        'es': 'Sin bypass de autenticación admin registrado. Prueba una carga SQLi en POST /login (campo username).',
    },
    'No per-session flag was issued for this session; start the lab again.': {
        'fr': "Aucun drapeau par session n'a été émis pour cette session ; redémarrez le labo.",
        'es': 'No se emitió ninguna bandera por sesión para esta sesión; reinicia el laboratorio.',
    },
    'UNION-based SQLi flag recovered from the secrets table.': {
        'fr': 'Drapeau SQLi basé sur UNION récupéré depuis la table secrets.',
        'es': 'Bandera SQLi basada en UNION recuperada de la tabla secrets.',
    },
    'SQLi flag not recovered. UNION-select the secrets table via GET /search?q=.': {
        'fr': 'Drapeau SQLi non récupéré. Faites un UNION-select sur la table secrets via GET /search?q=.',
        'es': 'Bandera SQLi no recuperada. Haz un UNION-select de la tabla secrets vía GET /search?q=.',
    },
    'Reflected XSS confirmed: the q parameter is echoed unescaped.': {
        'fr': 'XSS réfléchi confirmé : le paramètre q est renvoyé sans échappement.',
        'es': 'XSS reflejado confirmado: el parámetro q se devuelve sin escapar.',
    },
    'No XSS evidence recorded. Confirm /search?q= reflects markup unescaped.': {
        'fr': 'Aucune preuve XSS enregistrée. Confirmez que /search?q= reflète le balisage sans échappement.',
        'es': 'Sin evidencia XSS registrada. Confirma que /search?q= refleja el marcado sin escapar.',
    },
    'IDOR flag recovered from the admin account (/api/account/1).': {
        'fr': 'Drapeau IDOR récupéré depuis le compte admin (/api/account/1).',
        'es': 'Bandera IDOR recuperada de la cuenta admin (/api/account/1).',
    },
    'IDOR flag not recovered. Walk the /api/account/<id> ids to the admin record.': {
        'fr': "Drapeau IDOR non récupéré. Parcourez les ids /api/account/<id> jusqu'à l'enregistrement admin.",
        'es': 'Bandera IDOR no recuperada. Recorre los ids /api/account/<id> hasta el registro admin.',
    },
    'Command injection flag recovered via GET /diag?host=.': {
        'fr': "Drapeau d'injection de commande récupéré via GET /diag?host=.",
        'es': 'Bandera de inyección de comandos recuperada vía GET /diag?host=.',
    },
    'Command-injection flag not recovered. Inject a shell command into /diag?host=.': {
        'fr': "Drapeau d'injection de commande non récupéré. Injectez une commande shell dans /diag?host=.",
        'es': 'Bandera de inyección de comandos no recuperada. Inyecta un comando shell en /diag?host=.',
    },
    'Findings report generated: each vuln class, its evidence, and a remediation.': {
        'fr': 'Rapport de constats généré : chaque classe de vulnérabilité, sa preuve et une remédiation.',
        'es': 'Informe de hallazgos generado: cada clase de vulnerabilidad, su evidencia y una remediación.',
    },
    'No report yet. Summarise the five vulnerability classes and how to fix each.': {
        'fr': 'Pas encore de rapport. Résumez les cinq classes de vulnérabilités et comment corriger chacune.',
        'es': 'Aún no hay informe. Resume las cinco clases de vulnerabilidades y cómo corregir cada una.',
    },
    # ---- validators.py ----
    'You confirmed {0} is reachable.': {
        'fr': 'Vous avez confirmé que {0} est joignable.',
        'es': 'Confirmaste que {0} es alcanzable.',
    },
    '{0} has not been confirmed reachable yet.': {
        'fr': "{0} n'a pas encore été confirmé joignable.",
        'es': '{0} aún no se ha confirmado alcanzable.',
    },
    'You discovered {0} open port(s) on {1}.': {
        'fr': 'Vous avez découvert {0} port(s) ouvert(s) sur {1}.',
        'es': 'Descubriste {0} puerto(s) abierto(s) en {1}.',
    },
    'No exposed ports have been recorded yet.': {
        'fr': "Aucun port exposé n'a encore été enregistré.",
        'es': 'Aún no se ha registrado ningún puerto expuesto.',
    },
    'You identified services on {0} port(s).': {
        'fr': 'Vous avez identifié des services sur {0} port(s).',
        'es': 'Identificaste servicios en {0} puerto(s).',
    },
    'No services have been identified on the recorded ports yet.': {
        'fr': "Aucun service n'a encore été identifié sur les ports enregistrés.",
        'es': 'Aún no se ha identificado ningún servicio en los puertos registrados.',
    },
    'You captured version detail for {0} service(s).': {
        'fr': 'Vous avez capturé le détail de version pour {0} service(s).',
        'es': 'Capturaste el detalle de versión de {0} servicio(s).',
    },
    'No service versions have been recorded yet.': {
        'fr': "Aucune version de service n'a encore été enregistrée.",
        'es': 'Aún no se ha registrado ninguna versión de servicio.',
    },
    'Manual enumeration recorded.': {
        'fr': 'Énumération manuelle enregistrée.',
        'es': 'Enumeración manual registrada.',
    },
    'Record your manual enumeration findings first.': {
        'fr': "Enregistrez d'abord vos constats d'énumération manuelle.",
        'es': 'Registra primero tus hallazgos de enumeración manual.',
    },
    'Vulnerability research recorded.': {
        'fr': 'Recherche de vulnérabilités enregistrée.',
        'es': 'Investigación de vulnerabilidades registrada.',
    },
    'No vulnerability research has been recorded yet.': {
        'fr': "Aucune recherche de vulnérabilités n'a encore été enregistrée.",
        'es': 'Aún no se ha registrado ninguna investigación de vulnerabilidades.',
    },
    'A PortBlast result is available for comparison.': {
        'fr': 'Un résultat PortBlast est disponible pour comparaison.',
        'es': 'Hay un resultado de PortBlast disponible para comparar.',
    },
    'Run PortBlast against the training target to produce a result.': {
        'fr': "Lancez PortBlast contre la cible d'entraînement pour produire un résultat.",
        'es': 'Ejecuta PortBlast contra el objetivo de entrenamiento para producir un resultado.',
    },
    'You compared your manual findings with PortBlast.': {
        'fr': 'Vous avez comparé vos constats manuels avec PortBlast.',
        'es': 'Comparaste tus hallazgos manuales con PortBlast.',
    },
    'Complete the manual-vs-PortBlast comparison.': {
        'fr': 'Terminez la comparaison manuel contre PortBlast.',
        'es': 'Completa la comparación manual contra PortBlast.',
    },
    'PortBlast found exploit records for {0}.': {
        'fr': "PortBlast a trouvé des enregistrements d'exploit pour {0}.",
        'es': 'PortBlast encontró registros de exploit para {0}.',
    },
    'Run `portblast vuln <product> [version]` to look up exploits.': {
        'fr': 'Lancez `portblast vuln <product> [version]` pour rechercher des exploits.',
        'es': 'Ejecuta `portblast vuln <product> [version]` para buscar exploits.',
    },
    "PortBlast refused out-of-scope target '{0}'. Scope gating works.": {
        'fr': "PortBlast a refusé la cible hors périmètre '{0}'. Le contrôle de périmètre fonctionne.",
        'es': "PortBlast rechazó el objetivo fuera de alcance '{0}'. El control de alcance funciona.",
    },
    'Try a network action against a host outside scope and watch PortBlast refuse.': {
        'fr': 'Essayez une action réseau contre un hôte hors périmètre et regardez PortBlast refuser.',
        'es': 'Prueba una acción de red contra un host fuera de alcance y observa cómo PortBlast la rechaza.',
    },
    'PortBlast found valid credentials: {0}.': {
        'fr': 'PortBlast a trouvé des identifiants valides : {0}.',
        'es': 'PortBlast encontró credenciales válidas: {0}.',
    },
    'Run `portblast creds target.lab --service ssh` to test credentials.': {
        'fr': 'Lancez `portblast creds target.lab --service ssh` pour tester les identifiants.',
        'es': 'Ejecuta `portblast creds target.lab --service ssh` para probar credenciales.',
    },
    'Cracked {0} hash(es) offline: {1}.': {
        'fr': '{0} hash craqué(s) hors ligne : {1}.',
        'es': '{0} hash(es) crackeado(s) sin conexión: {1}.',
    },
    'Run `portblast crack <hashfile>` to crack a captured hash.': {
        'fr': 'Lancez `portblast crack <hashfile>` pour craquer un hash capturé.',
        'es': 'Ejecuta `portblast crack <hashfile>` para crackear un hash capturado.',
    },
    'PortBlast ran {0} (simulated session {1}).': {
        'fr': 'PortBlast a exécuté {0} (session simulée {1}).',
        'es': 'PortBlast ejecutó {0} (sesión simulada {1}).',
    },
    'Run `portblast exploit --module <module> --target target.lab`.': {
        'fr': 'Lancez `portblast exploit --module <module> --target target.lab`.',
        'es': 'Ejecuta `portblast exploit --module <module> --target target.lab`.',
    },
    'VLAN 10 exists.': {
        'fr': 'Le VLAN 10 existe.',
        'es': 'La VLAN 10 existe.',
    },
    'VLAN 10 has not been created yet.': {
        'fr': "Le VLAN 10 n'a pas encore été créé.",
        'es': 'La VLAN 10 aún no se ha creado.',
    },
    'VLAN 20 exists.': {
        'fr': 'Le VLAN 20 existe.',
        'es': 'La VLAN 20 existe.',
    },
    'VLAN 20 has not been created yet.': {
        'fr': "Le VLAN 20 n'a pas encore été créé.",
        'es': 'La VLAN 20 aún no se ha creado.',
    },
    'Configure the trunk on SW1.': {
        'fr': 'Configurez le trunk sur SW1.',
        'es': 'Configura el trunk en SW1.',
    },
    'SW1 trunk is configured.': {
        'fr': 'Le trunk SW1 est configuré.',
        'es': 'El trunk de SW1 está configurado.',
    },
    'Configure the trunk on SW2.': {
        'fr': 'Configurez le trunk sur SW2.',
        'es': 'Configura el trunk en SW2.',
    },
    'SW2 trunk is configured.': {
        'fr': 'Le trunk SW2 est configuré.',
        'es': 'El trunk de SW2 está configurado.',
    },
    "Configure the router's inter-VLAN interfaces.": {
        'fr': 'Configurez les interfaces inter-VLAN du routeur.',
        'es': 'Configura las interfaces entre VLAN del router.',
    },
    'Router sub-interfaces are configured.': {
        'fr': 'Les sous-interfaces du routeur sont configurées.',
        'es': 'Las subinterfaces del router están configuradas.',
    },
    'PC1 cannot reach its gateway yet.': {
        'fr': 'PC1 ne peut pas encore atteindre sa passerelle.',
        'es': 'PC1 aún no puede llegar a su puerta de enlace.',
    },
    'PC1 reaches its gateway.': {
        'fr': 'PC1 atteint sa passerelle.',
        'es': 'PC1 llega a su puerta de enlace.',
    },
    'PC2 cannot reach its gateway yet.': {
        'fr': 'PC2 ne peut pas encore atteindre sa passerelle.',
        'es': 'PC2 aún no puede llegar a su puerta de enlace.',
    },
    'PC2 reaches its gateway.': {
        'fr': 'PC2 atteint sa passerelle.',
        'es': 'PC2 llega a su puerta de enlace.',
    },
    'PC1 cannot reach PC2 yet.': {
        'fr': 'PC1 ne peut pas encore atteindre PC2.',
        'es': 'PC1 aún no puede llegar a PC2.',
    },
    'PC1 reaches PC2 across VLANs.': {
        'fr': 'PC1 atteint PC2 à travers les VLAN.',
        'es': 'PC1 llega a PC2 a través de las VLAN.',
    },
    'Create VLAN 10 and VLAN 20 on SW1.': {
        'fr': 'Créez le VLAN 10 et le VLAN 20 sur SW1.',
        'es': 'Crea la VLAN 10 y la VLAN 20 en SW1.',
    },
    'VLAN 10 and VLAN 20 exist on SW1.': {
        'fr': 'Le VLAN 10 et le VLAN 20 existent sur SW1.',
        'es': 'La VLAN 10 y la VLAN 20 existen en SW1.',
    },
    'Access ports are in the right VLANs.': {
        'fr': "Les ports d'accès sont dans les bons VLAN.",
        'es': 'Los puertos de acceso están en las VLAN correctas.',
    },
    'Put Gi0/1 in VLAN 10 and Gi0/2 in VLAN 20 as access ports.': {
        'fr': "Mettez Gi0/1 dans le VLAN 10 et Gi0/2 dans le VLAN 20 comme ports d'accès.",
        'es': 'Pon Gi0/1 en la VLAN 10 y Gi0/2 en la VLAN 20 como puertos de acceso.',
    },
    'Set SW1 Gi0/24 to trunk mode.': {
        'fr': 'Mettez SW1 Gi0/24 en mode trunk.',
        'es': 'Pon SW1 Gi0/24 en modo trunk.',
    },
    'The trunk to the router is up.': {
        'fr': 'Le trunk vers le routeur est actif.',
        'es': 'El trunk hacia el router está activo.',
    },
    'Enable Gi0/0 and add dot1Q subinterfaces .10 and .20 with gateway IPs.': {
        'fr': 'Activez Gi0/0 et ajoutez les sous-interfaces dot1Q .10 et .20 avec les IP de passerelle.',
        'es': 'Habilita Gi0/0 y añade las subinterfaces dot1Q .10 y .20 con las IP de puerta de enlace.',
    },
    'R1 subinterfaces route both VLANs.': {
        'fr': 'Les sous-interfaces R1 routent les deux VLAN.',
        'es': 'Las subinterfaces de R1 enrutan ambas VLAN.',
    },
    'Finish the switch and router config, then ping across the VLANs.': {
        'fr': 'Terminez la config du commutateur et du routeur, puis pinguez à travers les VLAN.',
        'es': 'Termina la configuración del conmutador y del router, y luego haz ping a través de las VLAN.',
    },
    'PC1 and PC2 can reach each other across VLANs.': {
        'fr': 'PC1 et PC2 peuvent se joindre à travers les VLAN.',
        'es': 'PC1 y PC2 pueden alcanzarse a través de las VLAN.',
    },
    'Address and enable R1 Gi0/0 (192.168.1.1) and Gi0/1 (10.0.0.1).': {
        'fr': 'Adressez et activez R1 Gi0/0 (192.168.1.1) et Gi0/1 (10.0.0.1).',
        'es': 'Direcciona y habilita R1 Gi0/0 (192.168.1.1) y Gi0/1 (10.0.0.1).',
    },
    "R1's LAN and WAN interfaces are up.": {
        'fr': 'Les interfaces LAN et WAN de R1 sont actives.',
        'es': 'Las interfaces LAN y WAN de R1 están activas.',
    },
    'Address and enable R2 Gi0/0 (192.168.2.1) and Gi0/1 (10.0.0.2).': {
        'fr': 'Adressez et activez R2 Gi0/0 (192.168.2.1) et Gi0/1 (10.0.0.2).',
        'es': 'Direcciona y habilita R2 Gi0/0 (192.168.2.1) y Gi0/1 (10.0.0.2).',
    },
    "R2's LAN and WAN interfaces are up.": {
        'fr': 'Les interfaces LAN et WAN de R2 sont actives.',
        'es': 'Las interfaces LAN y WAN de R2 están activas.',
    },
    'On R1: ip route 192.168.2.0 255.255.255.0 10.0.0.2.': {
        'fr': 'Sur R1 : ip route 192.168.2.0 255.255.255.0 10.0.0.2.',
        'es': 'En R1: ip route 192.168.2.0 255.255.255.0 10.0.0.2.',
    },
    'R1 has a route to LAN2.': {
        'fr': 'R1 a une route vers LAN2.',
        'es': 'R1 tiene una ruta hacia LAN2.',
    },
    'On R2: ip route 192.168.1.0 255.255.255.0 10.0.0.1.': {
        'fr': 'Sur R2 : ip route 192.168.1.0 255.255.255.0 10.0.0.1.',
        'es': 'En R2: ip route 192.168.1.0 255.255.255.0 10.0.0.1.',
    },
    'R2 has a route to LAN1.': {
        'fr': 'R2 a une route vers LAN1.',
        'es': 'R2 tiene una ruta hacia LAN1.',
    },
    "Finish both routers' interfaces and static routes, then ping end to end.": {
        'fr': 'Terminez les interfaces et les routes statiques des deux routeurs, puis pinguez de bout en bout.',
        'es': 'Termina las interfaces y rutas estáticas de ambos routers, y luego haz ping de extremo a extremo.',
    },
    'PC1 can reach PC2 across both routers.': {
        'fr': 'PC1 peut atteindre PC2 à travers les deux routeurs.',
        'es': 'PC1 puede llegar a PC2 a través de ambos routers.',
    },
    'Add a rule denying 192.168.1.20 (access-list 10 deny host 192.168.1.20).': {
        'fr': 'Ajoutez une règle refusant 192.168.1.20 (access-list 10 deny host 192.168.1.20).',
        'es': 'Añade una regla que deniegue 192.168.1.20 (access-list 10 deny host 192.168.1.20).',
    },
    'Your ACL denies the guest host.': {
        'fr': "Votre ACL refuse l'hôte invité.",
        'es': 'Tu ACL deniega el host invitado.',
    },
    'Add a permit-any rule so other hosts still pass (access-list 10 permit any).': {
        'fr': 'Ajoutez une règle permit-any pour que les autres hôtes passent encore (access-list 10 permit any).',
        'es': 'Añade una regla permit-any para que los demás hosts sigan pasando (access-list 10 permit any).',
    },
    'Your ACL permits everyone else.': {
        'fr': 'Votre ACL autorise tous les autres.',
        'es': 'Tu ACL permite a todos los demás.',
    },
    'Apply it near the destination: interface Gi0/1 → ip access-group 10 out.': {
        'fr': 'Appliquez-la près de la destination : interface Gi0/1 → ip access-group 10 out.',
        'es': 'Aplícala cerca del destino: interface Gi0/1 → ip access-group 10 out.',
    },
    'The ACL is applied to the traffic path.': {
        'fr': "L'ACL est appliquée au chemin du trafic.",
        'es': 'La ACL está aplicada a la ruta del tráfico.',
    },
    'From GUEST, ping 192.168.2.10 — it should now fail.': {
        'fr': 'Depuis GUEST, pinguez 192.168.2.10 — cela devrait maintenant échouer.',
        'es': 'Desde GUEST, haz ping a 192.168.2.10: ahora debería fallar.',
    },
    'The guest can no longer reach the server.': {
        'fr': "L'invité ne peut plus atteindre le serveur.",
        'es': 'El invitado ya no puede llegar al servidor.',
    },
    'From PC1, ping 192.168.2.10 — it should still succeed.': {
        'fr': 'Depuis PC1, pinguez 192.168.2.10 — cela devrait encore réussir.',
        'es': 'Desde PC1, haz ping a 192.168.2.10: debería seguir funcionando.',
    },
    'Trusted hosts still reach the server.': {
        'fr': 'Les hôtes de confiance atteignent encore le serveur.',
        'es': 'Los hosts de confianza siguen llegando al servidor.',
    },
    'On R1: router ospf 1, then network statements for its LAN and link in area 0.': {
        'fr': "Sur R1 : router ospf 1, puis des instructions network pour son LAN et son lien dans l'area 0.",
        'es': 'En R1: router ospf 1, luego instrucciones network para su LAN y su enlace en el área 0.',
    },
    'R1 advertises its networks in OSPF area 0.': {
        'fr': "R1 annonce ses réseaux dans l'area OSPF 0.",
        'es': 'R1 anuncia sus redes en el área OSPF 0.',
    },
    'On R2: advertise both link networks (10.0.12.0 and 10.0.23.0) in area 0.': {
        'fr': "Sur R2 : annoncez les deux réseaux de lien (10.0.12.0 et 10.0.23.0) dans l'area 0.",
        'es': 'En R2: anuncia ambas redes de enlace (10.0.12.0 y 10.0.23.0) en el área 0.',
    },
    'R2 advertises its networks in OSPF area 0.': {
        'fr': "R2 annonce ses réseaux dans l'area OSPF 0.",
        'es': 'R2 anuncia sus redes en el área OSPF 0.',
    },
    'On R3: advertise the link and the Server LAN in area 0.': {
        'fr': "Sur R3 : annoncez le lien et le LAN du serveur dans l'area 0.",
        'es': 'En R3: anuncia el enlace y la LAN del servidor en el área 0.',
    },
    'R3 advertises its networks in OSPF area 0.': {
        'fr': "R3 annonce ses réseaux dans l'area OSPF 0.",
        'es': 'R3 anuncia sus redes en el área OSPF 0.',
    },
    'All required OSPF adjacencies are up.': {
        'fr': 'Toutes les adjacences OSPF requises sont actives.',
        'es': 'Todas las adyacencias OSPF requeridas están activas.',
    },
    'Check show ip ospf neighbor — R1-R2 and R2-R3 should be FULL.': {
        'fr': 'Vérifiez show ip ospf neighbor — R1-R2 et R2-R3 devraient être FULL.',
        'es': 'Comprueba show ip ospf neighbor: R1-R2 y R2-R3 deberían estar FULL.',
    },
    'From PC-A, ping 192.168.3.10 once OSPF has converged.': {
        'fr': 'Depuis PC-A, pinguez 192.168.3.10 une fois OSPF convergé.',
        'es': 'Desde PC-A, haz ping a 192.168.3.10 una vez que OSPF haya convergido.',
    },
    'PC-A can reach Server-A across the OSPF network.': {
        'fr': 'PC-A peut atteindre Server-A à travers le réseau OSPF.',
        'es': 'PC-A puede llegar a Server-A a través de la red OSPF.',
    },
    'On R1: router bgp 65001, then neighbor 10.0.0.2 remote-as 65002.': {
        'fr': 'Sur R1 : router bgp 65001, puis neighbor 10.0.0.2 remote-as 65002.',
        'es': 'En R1: router bgp 65001, luego neighbor 10.0.0.2 remote-as 65002.',
    },
    "R1's eBGP neighbor to R2 is configured.": {
        'fr': 'Le voisin eBGP de R1 vers R2 est configuré.',
        'es': 'El vecino eBGP de R1 hacia R2 está configurado.',
    },
    'On R2: router bgp 65002, then neighbor 10.0.0.1 remote-as 65001.': {
        'fr': 'Sur R2 : router bgp 65002, puis neighbor 10.0.0.1 remote-as 65001.',
        'es': 'En R2: router bgp 65002, luego neighbor 10.0.0.1 remote-as 65001.',
    },
    "R2's eBGP neighbor to R1 is configured.": {
        'fr': 'Le voisin eBGP de R2 vers R1 est configuré.',
        'es': 'El vecino eBGP de R2 hacia R1 está configurado.',
    },
    'Both routers must point at each other with the correct remote-as; check show ip bgp summary.': {
        'fr': "Les deux routeurs doivent se pointer l'un vers l'autre avec le bon remote-as ; vérifiez show ip bgp summary.",
        'es': 'Ambos routers deben apuntarse entre sí con el remote-as correcto; comprueba show ip bgp summary.',
    },
    'The eBGP session is established.': {
        'fr': 'La session eBGP est établie.',
        'es': 'La sesión eBGP está establecida.',
    },
    'Both LANs are advertised into BGP.': {
        'fr': 'Les deux LAN sont annoncés dans BGP.',
        'es': 'Ambas LAN se anuncian en BGP.',
    },
    'network 192.168.1.0 mask 255.255.255.0 on R1, and 192.168.2.0 on R2.': {
        'fr': 'network 192.168.1.0 mask 255.255.255.0 sur R1, et 192.168.2.0 sur R2.',
        'es': 'network 192.168.1.0 mask 255.255.255.0 en R1, y 192.168.2.0 en R2.',
    },
    'From PC1, ping 192.168.2.10 once the session is up and routes are advertised.': {
        'fr': 'Depuis PC1, pinguez 192.168.2.10 une fois la session active et les routes annoncées.',
        'es': 'Desde PC1, haz ping a 192.168.2.10 una vez que la sesión esté activa y las rutas anunciadas.',
    },
    'PC1 can reach PC2 across the eBGP peering.': {
        'fr': "PC1 peut atteindre PC2 à travers l'appairage eBGP.",
        'es': 'PC1 puede llegar a PC2 a través del peering eBGP.',
    },
    'On R1: router eigrp 100, then network statements for its LAN and link (wildcards 0.0.0.255).': {
        'fr': 'Sur R1 : router eigrp 100, puis des instructions network pour son LAN et son lien (wildcards 0.0.0.255).',
        'es': 'En R1: router eigrp 100, luego instrucciones network para su LAN y su enlace (wildcards 0.0.0.255).',
    },
    'R1 runs EIGRP AS 100 and advertises its networks.': {
        'fr': 'R1 exécute EIGRP AS 100 et annonce ses réseaux.',
        'es': 'R1 ejecuta EIGRP AS 100 y anuncia sus redes.',
    },
    'On R2: router eigrp 100, then advertise both link networks (10.0.12.0 and 10.0.23.0).': {
        'fr': 'Sur R2 : router eigrp 100, puis annoncez les deux réseaux de lien (10.0.12.0 et 10.0.23.0).',
        'es': 'En R2: router eigrp 100, luego anuncia ambas redes de enlace (10.0.12.0 y 10.0.23.0).',
    },
    'R2 runs EIGRP AS 100 and advertises its networks.': {
        'fr': 'R2 exécute EIGRP AS 100 et annonce ses réseaux.',
        'es': 'R2 ejecuta EIGRP AS 100 y anuncia sus redes.',
    },
    'On R3: router eigrp 100, then advertise the link and the Server LAN.': {
        'fr': 'Sur R3 : router eigrp 100, puis annoncez le lien et le LAN du serveur.',
        'es': 'En R3: router eigrp 100, luego anuncia el enlace y la LAN del servidor.',
    },
    'R3 runs EIGRP AS 100 and advertises its networks.': {
        'fr': 'R3 exécute EIGRP AS 100 et annonce ses réseaux.',
        'es': 'R3 ejecuta EIGRP AS 100 y anuncia sus redes.',
    },
    'All required EIGRP adjacencies are up.': {
        'fr': 'Toutes les adjacences EIGRP requises sont actives.',
        'es': 'Todas las adyacencias EIGRP requeridas están activas.',
    },
    'Check show ip eigrp neighbors — R1-R2 and R2-R3 should appear. Both sides need AS 100.': {
        'fr': "Vérifiez show ip eigrp neighbors — R1-R2 et R2-R3 devraient apparaître. Les deux côtés ont besoin de l'AS 100.",
        'es': 'Comprueba show ip eigrp neighbors: R1-R2 y R2-R3 deberían aparecer. Ambos lados necesitan el AS 100.',
    },
    'From PC-A, ping 192.168.3.10 once EIGRP has converged.': {
        'fr': 'Depuis PC-A, pinguez 192.168.3.10 une fois EIGRP convergé.',
        'es': 'Desde PC-A, haz ping a 192.168.3.10 una vez que EIGRP haya convergido.',
    },
    'PC-A can reach Server-A across the EIGRP network.': {
        'fr': 'PC-A peut atteindre Server-A à travers le réseau EIGRP.',
        'es': 'PC-A puede llegar a Server-A a través de la red EIGRP.',
    },
    'On R1: router rip, version 2, no auto-summary, then network 192.168.1.0 and network 10.0.12.0.': {
        'fr': 'Sur R1 : router rip, version 2, no auto-summary, puis network 192.168.1.0 et network 10.0.12.0.',
        'es': 'En R1: router rip, version 2, no auto-summary, luego network 192.168.1.0 y network 10.0.12.0.',
    },
    'R1 runs RIPv2 (no auto-summary) and advertises its networks.': {
        'fr': 'R1 exécute RIPv2 (no auto-summary) et annonce ses réseaux.',
        'es': 'R1 ejecuta RIPv2 (no auto-summary) y anuncia sus redes.',
    },
    'On R2: router rip, version 2, no auto-summary, then network 10.0.12.0 and network 10.0.23.0.': {
        'fr': 'Sur R2 : router rip, version 2, no auto-summary, puis network 10.0.12.0 et network 10.0.23.0.',
        'es': 'En R2: router rip, version 2, no auto-summary, luego network 10.0.12.0 y network 10.0.23.0.',
    },
    'R2 runs RIPv2 (no auto-summary) and advertises its networks.': {
        'fr': 'R2 exécute RIPv2 (no auto-summary) et annonce ses réseaux.',
        'es': 'R2 ejecuta RIPv2 (no auto-summary) y anuncia sus redes.',
    },
    'On R3: router rip, version 2, no auto-summary, then network 10.0.23.0 and network 192.168.3.0.': {
        'fr': 'Sur R3 : router rip, version 2, no auto-summary, puis network 10.0.23.0 et network 192.168.3.0.',
        'es': 'En R3: router rip, version 2, no auto-summary, luego network 10.0.23.0 y network 192.168.3.0.',
    },
    'R3 runs RIPv2 (no auto-summary) and advertises its networks.': {
        'fr': 'R3 exécute RIPv2 (no auto-summary) et annonce ses réseaux.',
        'es': 'R3 ejecuta RIPv2 (no auto-summary) y anuncia sus redes.',
    },
    'Check show ip route for R entries — every router needs version 2 and no auto-summary.': {
        'fr': 'Vérifiez show ip route pour les entrées R — chaque routeur a besoin de la version 2 et de no auto-summary.',
        'es': 'Comprueba show ip route en busca de entradas R: cada router necesita version 2 y no auto-summary.',
    },
    'RIP routes are propagating between the routers.': {
        'fr': 'Les routes RIP se propagent entre les routeurs.',
        'es': 'Las rutas RIP se propagan entre los routers.',
    },
    'From PC-A, ping 192.168.3.10 once RIP has converged.': {
        'fr': 'Depuis PC-A, pinguez 192.168.3.10 une fois RIP convergé.',
        'es': 'Desde PC-A, haz ping a 192.168.3.10 una vez que RIP haya convergido.',
    },
    'PC-A can reach Server-A across the RIP network.': {
        'fr': 'PC-A peut atteindre Server-A à travers le réseau RIP.',
        'es': 'PC-A puede llegar a Server-A a través de la red RIP.',
    },
    'You identified the RDP brute-force source (203.0.113.99).': {
        'fr': 'Vous avez identifié la source de force brute RDP (203.0.113.99).',
        'es': 'Identificaste la fuente de fuerza bruta RDP (203.0.113.99).',
    },
    'Track the brute-force source IP as an IOC (hunt ioc <ip>).': {
        'fr': "Suivez l'IP source de force brute comme IOC (hunt ioc <ip>).",
        'es': 'Registra la IP fuente de fuerza bruta como IOC (hunt ioc <ip>).',
    },
    'You identified the tunneling domain ({0}).': {
        'fr': 'Vous avez identifié le domaine de tunneling ({0}).',
        'es': 'Identificaste el dominio de tunelización ({0}).',
    },
    'Track the DNS tunneling domain as an IOC (hunt ioc <domain>).': {
        'fr': 'Suivez le domaine de tunneling DNS comme IOC (hunt ioc <domain>).',
        'es': 'Registra el dominio de tunelización DNS como IOC (hunt ioc <domain>).',
    },
    'You identified the malware C2 server (203.0.113.200).': {
        'fr': 'Vous avez identifié le serveur C2 du malware (203.0.113.200).',
        'es': 'Identificaste el servidor C2 del malware (203.0.113.200).',
    },
    'Track the C2 server IP as an IOC (hunt ioc <ip>).': {
        'fr': "Suivez l'IP du serveur C2 comme IOC (hunt ioc <ip>).",
        'es': 'Registra la IP del servidor C2 como IOC (hunt ioc <ip>).',
    },
    'All four compromised hosts are isolated.': {
        'fr': 'Les quatre hôtes compromis sont isolés.',
        'es': 'Los cuatro hosts comprometidos están aislados.',
    },
    'Isolate the remaining compromised host(s): {0}.': {
        'fr': 'Isolez le(s) hôte(s) compromis restant(s) : {0}.',
        'es': 'Aísla el/los host(s) comprometido(s) restante(s): {0}.',
    },
    'Check the local addressing (ip addr).': {
        'fr': "Vérifiez l'adressage local (ip addr).",
        'es': 'Comprueba el direccionamiento local (ip addr).',
    },
    "You inspected the workstation's IP configuration.": {
        'fr': 'Vous avez inspecté la configuration IP du poste de travail.',
        'es': 'Inspeccionaste la configuración IP de la estación de trabajo.',
    },
    'Resolve the app hostname (dig or nslookup).': {
        'fr': "Résolvez le nom d'hôte de l'application (dig ou nslookup).",
        'es': 'Resuelve el nombre de host de la aplicación (dig o nslookup).',
    },
    "You resolved the app's name to an address.": {
        'fr': "Vous avez résolu le nom de l'application en adresse.",
        'es': 'Resolviste el nombre de la aplicación a una dirección.',
    },
    'Ping the default gateway.': {
        'fr': 'Pinguez la passerelle par défaut.',
        'es': 'Haz ping a la puerta de enlace predeterminada.',
    },
    'You confirmed the default gateway is reachable.': {
        'fr': 'Vous avez confirmé que la passerelle par défaut est joignable.',
        'es': 'Confirmaste que la puerta de enlace predeterminada es alcanzable.',
    },
    'Run a traceroute to the app.': {
        'fr': "Lancez un traceroute vers l'application.",
        'es': 'Ejecuta un traceroute hacia la aplicación.',
    },
    'You traced the path to the app.': {
        'fr': "Vous avez tracé le chemin vers l'application.",
        'es': 'Trazaste la ruta hacia la aplicación.',
    },
    'Request the app over HTTP (curl).': {
        'fr': "Demandez l'application en HTTP (curl).",
        'es': 'Solicita la aplicación por HTTP (curl).',
    },
    'You confirmed the web service responds.': {
        'fr': 'Vous avez confirmé que le service web répond.',
        'es': 'Confirmaste que el servicio web responde.',
    },
    'View the log (cat/tail /var/log/auth.log).': {
        'fr': 'Affichez le journal (cat/tail /var/log/auth.log).',
        'es': 'Muestra el registro (cat/tail /var/log/auth.log).',
    },
    'You opened the auth log.': {
        'fr': "Vous avez ouvert le journal d'authentification.",
        'es': 'Abriste el registro de autenticación.',
    },
    'Filter the failed logins (grep "Failed password" auth.log).': {
        'fr': 'Filtrez les connexions échouées (grep "Failed password" auth.log).',
        'es': 'Filtra los inicios de sesión fallidos (grep "Failed password" auth.log).',
    },
    'You found the failed login attempts.': {
        'fr': 'Vous avez trouvé les tentatives de connexion échouées.',
        'es': 'Encontraste los intentos de inicio de sesión fallidos.',
    },
    'The brute-force comes from one IP — grep for 203.0.113.66.': {
        'fr': "La force brute vient d'une seule IP — grep pour 203.0.113.66.",
        'es': 'La fuerza bruta viene de una sola IP: haz grep de 203.0.113.66.',
    },
    "You identified the attacker's IP.": {
        'fr': "Vous avez identifié l'IP de l'attaquant.",
        'es': 'Identificaste la IP del atacante.',
    },
    'Find the login that succeeded (grep "Accepted password" auth.log).': {
        'fr': 'Trouvez la connexion qui a réussi (grep "Accepted password" auth.log).',
        'es': 'Encuentra el inicio de sesión que tuvo éxito (grep "Accepted password" auth.log).',
    },
    'You found the successful login.': {
        'fr': 'Vous avez trouvé la connexion réussie.',
        'es': 'Encontraste el inicio de sesión exitoso.',
    },
    'Which account did the attacker get into? grep for that username.': {
        'fr': "Dans quel compte l'attaquant est-il entré ? grep pour ce nom d'utilisateur.",
        'es': '¿En qué cuenta entró el atacante? Haz grep de ese nombre de usuario.',
    },
    'You identified the compromised account.': {
        'fr': 'Vous avez identifié le compte compromis.',
        'es': 'Identificaste la cuenta comprometida.',
    },
    'List the buckets (aws s3 ls).': {
        'fr': 'Listez les buckets (aws s3 ls).',
        'es': 'Lista los buckets (aws s3 ls).',
    },
    "You listed the account's S3 buckets.": {
        'fr': 'Vous avez listé les buckets S3 du compte.',
        'es': 'Listaste los buckets S3 de la cuenta.',
    },
    "Check each bucket's ACL/public-access-block — one is open to AllUsers.": {
        'fr': "Vérifiez l'ACL/public-access-block de chaque bucket — l'un est ouvert à AllUsers.",
        'es': 'Comprueba la ACL/public-access-block de cada bucket: uno está abierto a AllUsers.',
    },
    'You found the publicly-exposed bucket.': {
        'fr': 'Vous avez trouvé le bucket exposé publiquement.',
        'es': 'Encontraste el bucket expuesto públicamente.',
    },
    'Inspect the firewall rules (aws ec2 describe-security-groups) for 0.0.0.0/0 on port 22.': {
        'fr': 'Inspectez les règles de pare-feu (aws ec2 describe-security-groups) pour 0.0.0.0/0 sur le port 22.',
        'es': 'Inspecciona las reglas del cortafuegos (aws ec2 describe-security-groups) en busca de 0.0.0.0/0 en el puerto 22.',
    },
    'You found the security group with SSH open to the world.': {
        'fr': 'Vous avez trouvé le groupe de sécurité avec SSH ouvert au monde.',
        'es': 'Encontraste el grupo de seguridad con SSH abierto al mundo.',
    },
    "Check users' attached policies (aws iam list-attached-user-policies) for AdministratorAccess.": {
        'fr': 'Vérifiez les politiques attachées aux utilisateurs (aws iam list-attached-user-policies) pour AdministratorAccess.',
        'es': 'Comprueba las políticas adjuntas a los usuarios (aws iam list-attached-user-policies) en busca de AdministratorAccess.',
    },
    'You found the over-privileged IAM user.': {
        'fr': "Vous avez trouvé l'utilisateur IAM sur-privilégié.",
        'es': 'Encontraste el usuario IAM con privilegios excesivos.',
    },
    'List access keys per user (aws iam list-access-keys) and check their age.': {
        'fr': "Listez les clés d'accès par utilisateur (aws iam list-access-keys) et vérifiez leur âge.",
        'es': 'Lista las claves de acceso por usuario (aws iam list-access-keys) y comprueba su antigüedad.',
    },
    'You found the stale, never-rotated access key.': {
        'fr': "Vous avez trouvé la clé d'accès périmée, jamais renouvelée.",
        'es': 'Encontraste la clave de acceso obsoleta, nunca rotada.',
    },
    'Read the config (cat main.tf).': {
        'fr': 'Lisez la config (cat main.tf).',
        'es': 'Lee la configuración (cat main.tf).',
    },
    'Run terraform init.': {
        'fr': 'Lancez terraform init.',
        'es': 'Ejecuta terraform init.',
    },
    'You initialized the Terraform working directory.': {
        'fr': 'Vous avez initialisé le répertoire de travail Terraform.',
        'es': 'Inicializaste el directorio de trabajo de Terraform.',
    },
    'Scan the config (tfsec) — it flags a HIGH issue.': {
        'fr': 'Scannez la config (tfsec) — il signale un problème HIGH.',
        'es': 'Escanea la configuración (tfsec): marca un problema HIGH.',
    },
    'You found the insecure default before applying.': {
        'fr': "Vous avez trouvé le défaut non sécurisé avant d'appliquer.",
        'es': 'Encontraste el valor inseguro por defecto antes de aplicar.',
    },
    'Run terraform plan (after init).': {
        'fr': 'Lancez terraform plan (après init).',
        'es': 'Ejecuta terraform plan (después de init).',
    },
    'You previewed the execution plan.': {
        'fr': "Vous avez prévisualisé le plan d'exécution.",
        'es': 'Previsualizaste el plan de ejecución.',
    },
    'Run terraform apply (after init).': {
        'fr': 'Lancez terraform apply (après init).',
        'es': 'Ejecuta terraform apply (después de init).',
    },
    'You provisioned the resources.': {
        'fr': 'Vous avez provisionné les ressources.',
        'es': 'Aprovisionaste los recursos.',
    },
    'Check the engine: docker info (or systemctl status docker).': {
        'fr': 'Vérifiez le moteur : docker info (ou systemctl status docker).',
        'es': 'Comprueba el motor: docker info (o systemctl status docker).',
    },
    'You deployed the Nginx container with its port published.': {
        'fr': 'Vous avez déployé le conteneur Nginx avec son port publié.',
        'es': 'Desplegaste el contenedor Nginx con su puerto publicado.',
    },
    'You verified the Docker Engine is running.': {
        'fr': 'Vous avez vérifié que le moteur Docker tourne.',
        'es': 'Verificaste que el motor de Docker está en ejecución.',
    },
    'docker run -d --name lab-nginx -p 8080:80 nginx.': {
        'fr': 'docker run -d --name lab-nginx -p 8080:80 nginx.',
        'es': 'docker run -d --name lab-nginx -p 8080:80 nginx.',
    },
    'Inspect it: docker inspect lab-nginx (or docker logs lab-nginx).': {
        'fr': 'Inspectez-le : docker inspect lab-nginx (ou docker logs lab-nginx).',
        'es': 'Inspecciónalo: docker inspect lab-nginx (o docker logs lab-nginx).',
    },
    'You investigated the running container.': {
        'fr': "Vous avez enquêté sur le conteneur en cours d'exécution.",
        'es': 'Investigaste el contenedor en ejecución.',
    },
    'You created a custom Docker network.': {
        'fr': 'Vous avez créé un réseau Docker personnalisé.',
        'es': 'Creaste una red Docker personalizada.',
    },
    'docker network create security-lab.': {
        'fr': 'docker network create security-lab.',
        'es': 'docker network create security-lab.',
    },
    'You created a Docker volume for persistence.': {
        'fr': 'Vous avez créé un volume Docker pour la persistance.',
        'es': 'Creaste un volumen Docker para persistencia.',
    },
    'docker volume create <name> (databases need persistent storage).': {
        'fr': "docker volume create <name> (les bases de données ont besoin d'un stockage persistant).",
        'es': 'docker volume create <name> (las bases de datos necesitan almacenamiento persistente).',
    },
    'You brought up the stack with Compose.': {
        'fr': 'Vous avez démarré la pile avec Compose.',
        'es': 'Levantaste la pila con Compose.',
    },
    'docker compose up -d.': {
        'fr': 'docker compose up -d.',
        'es': 'docker compose up -d.',
    },
    'You searched the centralized events in the SIEM.': {
        'fr': 'Vous avez recherché dans les événements centralisés du SIEM.',
        'es': 'Buscaste en los eventos centralizados del SIEM.',
    },
    'siem search (optionally field=value, e.g. event_type=auth_failure).': {
        'fr': 'siem search (optionnellement field=value, par ex. event_type=auth_failure).',
        'es': 'siem search (opcionalmente field=value, p. ej. event_type=auth_failure).',
    },
    'See which detection rules fired: siem alerts.': {
        'fr': 'Voyez quelles règles de détection se sont déclenchées : siem alerts.',
        'es': 'Mira qué reglas de detección se activaron: siem alerts.',
    },
    'You found the brute-force detection alert.': {
        'fr': "Vous avez trouvé l'alerte de détection de force brute.",
        'es': 'Encontraste la alerta de detección de fuerza bruta.',
    },
    'Pivot on the source: siem search src_ip=<the IP that appears on every malicious event>.': {
        'fr': "Pivotez sur la source : siem search src_ip=<l'IP qui apparaît sur chaque événement malveillant>.",
        'es': 'Pivota sobre la fuente: siem search src_ip=<la IP que aparece en cada evento malicioso>.',
    },
    'You pinned down the attacker and their kill chain.': {
        'fr': "Vous avez cerné l'attaquant et sa chaîne d'attaque.",
        'es': 'Identificaste al atacante y su cadena de ataque.',
    },
    'Review what fired: alerts (then alert <id> for detail).': {
        'fr': "Examinez ce qui s'est déclenché : alerts (puis alert <id> pour le détail).",
        'es': 'Revisa qué se activó: alerts (luego alert <id> para el detalle).',
    },
    'You triaged the fired detection alerts.': {
        'fr': 'Vous avez trié les alertes de détection déclenchées.',
        'es': 'Clasificaste las alertas de detección activadas.',
    },
    'Build the timeline for the breached host: timeline ws-finance01.': {
        'fr': "Construisez la chronologie de l'hôte compromis : timeline ws-finance01.",
        'es': 'Construye la línea de tiempo del host comprometido: timeline ws-finance01.',
    },
    'You reconstructed the RDP intrusion including lateral movement.': {
        'fr': "Vous avez reconstruit l'intrusion RDP, y compris le mouvement latéral.",
        'es': 'Reconstruiste la intrusión RDP, incluido el movimiento lateral.',
    },
    'Build the timeline for the tunneling host: timeline ws-hr02 (or its IP).': {
        'fr': "Construisez la chronologie de l'hôte de tunneling : timeline ws-hr02 (ou son IP).",
        'es': 'Construye la línea de tiempo del host de tunelización: timeline ws-hr02 (o su IP).',
    },
    'You scoped the exfiltration to its source host.': {
        'fr': "Vous avez cerné l'exfiltration jusqu'à son hôte source.",
        'es': 'Delimitaste la exfiltración hasta su host de origen.',
    },
    'Once IOCs are tracked and hosts isolated: report.': {
        'fr': 'Une fois les IOC suivis et les hôtes isolés : report.',
        'es': 'Una vez registrados los IOC y aislados los hosts: report.',
    },
    'You generated the incident report.': {
        'fr': "Vous avez généré le rapport d'incident.",
        'es': 'Generaste el informe del incidente.',
    },
    'One external IP is contacted over and over — grep for it in conn.log.': {
        'fr': 'Une IP externe est contactée encore et encore — grep pour elle dans conn.log.',
        'es': 'Una IP externa es contactada una y otra vez: haz grep de ella en conn.log.',
    },
    'You found the suspicious destination.': {
        'fr': 'Vous avez trouvé la destination suspecte.',
        'es': 'Encontraste el destino sospechoso.',
    },
    'Which internal host keeps talking to that destination? grep its IP.': {
        'fr': 'Quel hôte interne continue de parler à cette destination ? grep son IP.',
        'es': '¿Qué host interno sigue hablando con ese destino? Haz grep de su IP.',
    },
    'You identified the beaconing internal host.': {
        'fr': "Vous avez identifié l'hôte interne qui émet les balises.",
        'es': 'Identificaste el host interno que emite las balizas.',
    },
    'Check http.log for the repeated request path (e.g. /api/v1/beacon).': {
        'fr': 'Vérifiez http.log pour le chemin de requête répété (par ex. /api/v1/beacon).',
        'es': 'Comprueba http.log en busca de la ruta de solicitud repetida (p. ej. /api/v1/beacon).',
    },
    'You found the C2 beacon URI.': {
        'fr': "Vous avez trouvé l'URI de balise C2.",
        'es': 'Encontraste la URI de baliza C2.',
    },
    'Beacons rarely use a browser UA — grep http.log for the client (Go-http-client).': {
        'fr': 'Les balises utilisent rarement un UA de navigateur — grep http.log pour le client (Go-http-client).',
        'es': 'Las balizas rara vez usan un UA de navegador: haz grep en http.log del cliente (Go-http-client).',
    },
    'You spotted the automated user-agent.': {
        'fr': 'Vous avez repéré le user-agent automatisé.',
        'es': 'Detectaste el user-agent automatizado.',
    },
    'DNS tunneling uses TXT records — grep TXT in dns.log.': {
        'fr': 'Le tunneling DNS utilise des enregistrements TXT — grep TXT dans dns.log.',
        'es': 'La tunelización DNS usa registros TXT: haz grep de TXT en dns.log.',
    },
    'You found the unusual TXT queries.': {
        'fr': 'Vous avez trouvé les requêtes TXT inhabituelles.',
        'es': 'Encontraste las consultas TXT inusuales.',
    },
    'Look for a lookalike of globocorp.com (e.g. g1obocorp.com).': {
        'fr': 'Cherchez un sosie de globocorp.com (par ex. g1obocorp.com).',
        'es': 'Busca un imitador de globocorp.com (p. ej. g1obocorp.com).',
    },
    'You found the typosquatted domain.': {
        'fr': 'Vous avez trouvé le domaine typosquatté.',
        'es': 'Encontraste el dominio con typosquatting.',
    },
    'A single odd domain gets many base64-looking subdomains — grep for it (dnsexfil.xyz).': {
        'fr': "Un seul domaine étrange reçoit beaucoup de sous-domaines d'allure base64 — grep pour lui (dnsexfil.xyz).",
        'es': 'Un solo dominio extraño recibe muchos subdominios con aspecto base64: haz grep de él (dnsexfil.xyz).',
    },
    'You identified the exfiltration domain.': {
        'fr': "Vous avez identifié le domaine d'exfiltration.",
        'es': 'Identificaste el dominio de exfiltración.',
    },
    'Which internal host is sending the tunneling queries? grep its IP.': {
        'fr': 'Quel hôte interne envoie les requêtes de tunneling ? grep son IP.',
        'es': '¿Qué host interno envía las consultas de tunelización? Haz grep de su IP.',
    },
    'You identified the exfiltrating client.': {
        'fr': 'Vous avez identifié le client qui exfiltre.',
        'es': 'Identificaste el cliente que exfiltra.',
    },
    'You found the ransomware file extensions.': {
        'fr': 'Vous avez trouvé les extensions de fichiers du ransomware.',
        'es': 'Encontraste las extensiones de archivo del ransomware.',
    },
    'grep for .locked / .encrypted in smb.log.': {
        'fr': 'grep pour .locked / .encrypted dans smb.log.',
        'es': 'haz grep de .locked / .encrypted en smb.log.',
    },
    'Which host is writing all those files? grep its name/IP.': {
        'fr': 'Quel hôte écrit tous ces fichiers ? grep son nom/IP.',
        'es': '¿Qué host está escribiendo todos esos archivos? Haz grep de su nombre/IP.',
    },
    'You identified the infected host.': {
        'fr': "Vous avez identifié l'hôte infecté.",
        'es': 'Identificaste el host infectado.',
    },
    'Ransomware drops a note — grep for DECRYPT / readme.': {
        'fr': 'Le ransomware dépose une note — grep pour DECRYPT / readme.',
        'es': 'El ransomware deja una nota: haz grep de DECRYPT / readme.',
    },
    'You found the ransom note.': {
        'fr': 'Vous avez trouvé la note de rançon.',
        'es': 'Encontraste la nota de rescate.',
    },
    'How many files were written/encrypted? grep the write operations.': {
        'fr': "Combien de fichiers ont été écrits/chiffrés ? grep les opérations d'écriture.",
        'es': '¿Cuántos archivos se escribieron/cifraron? Haz grep de las operaciones de escritura.',
    },
    'You assessed the scope of the damage.': {
        'fr': "Vous avez évalué l'étendue des dégâts.",
        'es': 'Evaluaste el alcance del daño.',
    },
    'Check the interpreter (python3 --version).': {
        'fr': "Vérifiez l'interpréteur (python3 --version).",
        'es': 'Comprueba el intérprete (python3 --version).',
    },
    'You verified the Python interpreter.': {
        'fr': "Vous avez vérifié l'interpréteur Python.",
        'es': 'Verificaste el intérprete de Python.',
    },
    'One-liner: python3 -c "print(sum(1 for l in open(\'auth.log\') if \'Failed\' in l))".': {
        'fr': 'Une ligne : python3 -c "print(sum(1 for l in open(\'auth.log\') if \'Failed\' in l))".',
        'es': 'Una línea: python3 -c "print(sum(1 for l in open(\'auth.log\') if \'Failed\' in l))".',
    },
    'You counted the failed logins with Python.': {
        'fr': 'Vous avez compté les connexions échouées avec Python.',
        'es': 'Contaste los inicios de sesión fallidos con Python.',
    },
    'You extracted the unique source IPs with Python.': {
        'fr': 'Vous avez extrait les IP sources uniques avec Python.',
        'es': 'Extrajiste las IP de origen únicas con Python.',
    },
    're.findall an IPv4 pattern over the log and wrap it in set().': {
        'fr': 're.findall un motif IPv4 sur le journal et enveloppez-le dans set().',
        'es': 're.findall un patrón IPv4 sobre el registro y envuélvelo en set().',
    },
    'You queried the alerts API from Python.': {
        'fr': "Vous avez interrogé l'API des alertes depuis Python.",
        'es': 'Consultaste la API de alertas desde Python.',
    },
    "urllib.request.urlopen('http://localhost:8080/api/alerts') + json.load — see help.": {
        'fr': "urllib.request.urlopen('http://localhost:8080/api/alerts') + json.load — voir help.",
        'es': "urllib.request.urlopen('http://localhost:8080/api/alerts') + json.load — consulta help.",
    },
    'You port-scanned 10.0.0.8 with Python sockets.': {
        'fr': 'Vous avez scanné les ports de 10.0.0.8 avec des sockets Python.',
        'es': 'Escaneaste los puertos de 10.0.0.8 con sockets de Python.',
    },
    "socket.socket().connect_ex(('10.0.0.8', port)) == 0 means open — see help.": {
        'fr': "socket.socket().connect_ex(('10.0.0.8', port)) == 0 signifie ouvert — voir help.",
        'es': "socket.socket().connect_ex(('10.0.0.8', port)) == 0 significa abierto — consulta help.",
    },
    'You printed a greeting built from a variable.': {
        'fr': 'Vous avez imprimé un salut construit depuis une variable.',
        'es': 'Imprimiste un saludo construido desde una variable.',
    },
    'python3 -c "name=\'ada\'; print(\'hello, \' + name)" — see help.': {
        'fr': 'python3 -c "name=\'ada\'; print(\'hello, \' + name)" — voir help.',
        'es': 'python3 -c "name=\'ada\'; print(\'hello, \' + name)" — consulta help.',
    },
    'You looped with for and range().': {
        'fr': 'Vous avez bouclé avec for et range().',
        'es': 'Iteraste con for y range().',
    },
    'python3 -c "for i in range(3): print(\'port\', i)" — see help.': {
        'fr': 'python3 -c "for i in range(3): print(\'port\', i)" — voir help.',
        'es': 'python3 -c "for i in range(3): print(\'port\', i)" — consulta help.',
    },
    'You wrote a Python script to a file.': {
        'fr': 'Vous avez écrit un script Python dans un fichier.',
        'es': 'Escribiste un script de Python en un archivo.',
    },
    'echo "lines = open(\'notes.txt\').read().splitlines()" > count.py, then append the print line with >>.': {
        'fr': 'echo "lines = open(\'notes.txt\').read().splitlines()" > count.py, puis ajoutez la ligne print avec >>.',
        'es': 'echo "lines = open(\'notes.txt\').read().splitlines()" > count.py, luego añade la línea print con >>.',
    },
    'You ran your Python script.': {
        'fr': 'Vous avez exécuté votre script Python.',
        'es': 'Ejecutaste tu script de Python.',
    },
    'python3 count.py — it prints the number of lines in notes.txt.': {
        'fr': 'python3 count.py — il imprime le nombre de lignes dans notes.txt.',
        'es': 'python3 count.py — imprime el número de líneas en notes.txt.',
    },
    'Parse switch.cfg with Python — see help for the one-liner.': {
        'fr': 'Analysez switch.cfg avec Python — voir help pour la ligne unique.',
        'es': 'Analiza switch.cfg con Python — consulta help para la línea única.',
    },
    'You listed the VLAN 10 access ports from the switch config.': {
        'fr': "Vous avez listé les ports d'accès du VLAN 10 depuis la config du commutateur.",
        'es': 'Listaste los puertos de acceso de la VLAN 10 desde la configuración del conmutador.',
    },
    "Loop over ['sw1','sw2','sw3'] and print a hostname line per device — see help.": {
        'fr': "Bouclez sur ['sw1','sw2','sw3'] et imprimez une ligne hostname par appareil — voir help.",
        'es': "Itera sobre ['sw1','sw2','sw3'] e imprime una línea hostname por dispositivo — consulta help.",
    },
    'You generated device configs with a Python loop.': {
        'fr': "Vous avez généré des configs d'appareils avec une boucle Python.",
        'es': 'Generaste configuraciones de dispositivos con un bucle de Python.',
    },
    'You saved the generated configs to a file.': {
        'fr': 'Vous avez enregistré les configs générées dans un fichier.',
        'es': 'Guardaste las configuraciones generadas en un archivo.',
    },
    "open('day0.txt','w') and write the generated lines — see help.": {
        'fr': "open('day0.txt','w') et écrivez les lignes générées — voir help.",
        'es': "open('day0.txt','w') y escribe las líneas generadas — consulta help.",
    },
    'You verified the generated file with cat.': {
        'fr': 'Vous avez vérifié le fichier généré avec cat.',
        'es': 'Verificaste el archivo generado con cat.',
    },
    'cat day0.txt — the three hostname lines should be there.': {
        'fr': 'cat day0.txt — les trois lignes hostname devraient être là.',
        'es': 'cat day0.txt — las tres líneas hostname deberían estar ahí.',
    },
    'You ran the vulnerability scan and captured 12 findings.': {
        'fr': 'Vous avez lancé le scan de vulnérabilités et capturé 12 constats.',
        'es': 'Ejecutaste el escaneo de vulnerabilidades y capturaste 12 hallazgos.',
    },
    'Run a scan first: scan 10.0.1.0/24.': {
        'fr': "Lancez d'abord un scan : scan 10.0.1.0/24.",
        'es': 'Ejecuta primero un escaneo: scan 10.0.1.0/24.',
    },
    'You inspected CVSS vectors on multiple findings.': {
        'fr': 'Vous avez inspecté les vecteurs CVSS sur plusieurs constats.',
        'es': 'Inspeccionaste los vectores CVSS en varios hallazgos.',
    },
    'Inspect finding detail twice: vuln VULN-001, then vuln VULN-003.': {
        'fr': "Inspectez le détail d'un constat deux fois : vuln VULN-001, puis vuln VULN-003.",
        'es': 'Inspecciona el detalle de un hallazgo dos veces: vuln VULN-001, luego vuln VULN-003.',
    },
    'You checked the CISA KEV catalog (2 matches in this environment).': {
        'fr': 'Vous avez vérifié le catalogue CISA KEV (2 correspondances dans cet environnement).',
        'es': 'Comprobaste el catálogo CISA KEV (2 coincidencias en este entorno).',
    },
    'Check the KEV catalog: kev.': {
        'fr': 'Vérifiez le catalogue KEV : kev.',
        'es': 'Comprueba el catálogo KEV: kev.',
    },
    'Submit your top-3 by risk: prioritize VULN-001 VULN-003 VULN-002.': {
        'fr': 'Soumettez votre top-3 par risque : prioritize VULN-001 VULN-003 VULN-002.',
        'es': 'Envía tu top-3 por riesgo: prioritize VULN-001 VULN-003 VULN-002.',
    },
    'VULN-001 (Log4Shell: CVSS 10.0, EPSS 0.97, KEV, critical web server) is the clear #1. Re-check.': {
        'fr': 'VULN-001 (Log4Shell : CVSS 10.0, EPSS 0.97, KEV, serveur web critique) est clairement le n°1. Revérifiez.',
        'es': 'VULN-001 (Log4Shell: CVSS 10.0, EPSS 0.97, KEV, servidor web crítico) es claramente el n.º 1. Vuelve a comprobar.',
    },
    'Your top-3 misses VULN-003. CVSS 7.5 looks medium — but EPSS 0.78, KEV-listed, on a CRITICAL web server. CVSS alone misleads; weigh exploitability and asset context.': {
        'fr': "Votre top-3 manque VULN-003. CVSS 7.5 semble moyen — mais EPSS 0.78, listé KEV, sur un serveur web CRITIQUE. Le CVSS seul trompe ; pesez l'exploitabilité et le contexte de l'actif.",
        'es': 'A tu top-3 le falta VULN-003. CVSS 7.5 parece medio, pero EPSS 0.78, listado en KEV, en un servidor web CRÍTICO. El CVSS solo engaña; sopesa la explotabilidad y el contexto del activo.',
    },
    'VULN-004 does not belong in the top-3. Yes, CVSS 9.8 — but EPSS 0.22, not KEV-listed, on a LOW-criticality IoT camera with no patch available. Compare `prioritize --by cvss`.': {
        'fr': "VULN-004 n'a pas sa place dans le top-3. Oui, CVSS 9.8 — mais EPSS 0.22, non listé KEV, sur une caméra IoT de criticité FAIBLE sans correctif disponible. Comparez `prioritize --by cvss`.",
        'es': 'VULN-004 no pertenece al top-3. Sí, CVSS 9.8, pero EPSS 0.22, no listado en KEV, en una cámara IoT de criticidad BAJA sin parche disponible. Compara `prioritize --by cvss`.',
    },
    'Correct prioritization: {0} — risk-weighted, not CVSS-sorted.': {
        'fr': 'Priorisation correcte : {0} — pondérée par le risque, pas triée par CVSS.',
        'es': 'Priorización correcta: {0} — ponderada por riesgo, no ordenada por CVSS.',
    },
    'You planned both remediation ({0}) and mitigation ({1}).': {
        'fr': "Vous avez planifié à la fois la remédiation ({0}) et l'atténuation ({1}).",
        'es': 'Planificaste tanto la remediación ({0}) como la mitigación ({1}).',
    },
    'Good on patching — but VULN-004 has no patch. Use mitigate for it.': {
        'fr': "Bien pour le correctif — mais VULN-004 n'a pas de correctif. Utilisez mitigate pour elle.",
        'es': 'Bien con el parche, pero VULN-004 no tiene parche. Usa mitigate para ella.',
    },
    'Plan fixes: remediate <id> for patchable vulns, mitigate <id> where no patch exists.': {
        'fr': "Planifiez les corrections : remediate <id> pour les vulnérabilités corrigeables, mitigate <id> là où aucun correctif n'existe.",
        'es': 'Planifica las correcciones: remediate <id> para vulnerabilidades parcheables, mitigate <id> donde no exista parche.',
    },
    'All three top-risk findings are addressed.': {
        'fr': 'Les trois constats au risque le plus élevé sont traités.',
        'es': 'Los tres hallazgos de mayor riesgo están atendidos.',
    },
    'Top-risk findings still untreated: {0}.': {
        'fr': 'Constats au risque le plus élevé encore non traités : {0}.',
        'es': 'Hallazgos de mayor riesgo aún sin tratar: {0}.',
    },
    'Follow-up scan confirms the fixes.': {
        'fr': 'Le scan de suivi confirme les corrections.',
        'es': 'El escaneo de seguimiento confirma las correcciones.',
    },
    'Verify with a follow-up scan: rescan.': {
        'fr': 'Vérifiez avec un scan de suivi : rescan.',
        'es': 'Verifica con un escaneo de seguimiento: rescan.',
    },
    'Executive summary generated.': {
        'fr': 'Résumé exécutif généré.',
        'es': 'Resumen ejecutivo generado.',
    },
    'Generate the executive summary: report.': {
        'fr': 'Générez le résumé exécutif : report.',
        'es': 'Genera el resumen ejecutivo: report.',
    },
    'Unknown subnetting problem {0}.': {
        'fr': 'Problème de sous-réseau inconnu {0}.',
        'es': 'Problema de subred desconocido {0}.',
    },
    'No answers recorded yet — type "practice" then "answer ...".': {
        'fr': 'Aucune réponse enregistrée pour le moment — tapez "practice" puis "answer ...".',
        'es': 'Aún no hay respuestas registradas: escribe "practice" y luego "answer ...".',
    },
    '"{0}" solved correctly.': {
        'fr': '"{0}" résolu correctement.',
        'es': '"{0}" resuelto correctamente.',
    },
    'missing: {0}': {
        'fr': 'manquant : {0}',
        'es': 'falta: {0}',
    },
    'incorrect: {0}': {
        'fr': 'incorrect : {0}',
        'es': 'incorrecto: {0}',
    },
    '{0} (you: {1}, expected: {2})': {
        'fr': '{0} (vous : {1}, attendu : {2})',
        'es': '{0} (tú: {1}, esperado: {2})',
    },
    'Not quite — {0}.': {
        'fr': 'Pas tout à fait — {0}.',
        'es': 'No del todo — {0}.',
    },
    'Every device in the topology has been inspected.': {
        'fr': 'Chaque appareil de la topologie a été inspecté.',
        'es': 'Cada dispositivo de la topología ha sido inspeccionado.',
    },
    'Inspect the remaining device(s): {0}.': {
        'fr': 'Inspectez le(s) appareil(s) restant(s) : {0}.',
        'es': 'Inspecciona el/los dispositivo(s) restante(s): {0}.',
    },
    'The firewall policies have been inspected.': {
        'fr': 'Les politiques du pare-feu ont été inspectées.',
        'es': 'Las políticas del cortafuegos han sido inspeccionadas.',
    },
    'Open the firewall console and review the current rules.': {
        'fr': 'Ouvrez la console du pare-feu et examinez les règles actuelles.',
        'es': 'Abre la consola del cortafuegos y revisa las reglas actuales.',
    },
    'The incident is documented: what happened, the cause, and the fix.': {
        'fr': "L'incident est documenté : ce qui s'est passé, la cause et la correction.",
        'es': 'El incidente está documentado: qué pasó, la causa y la corrección.',
    },
    'Document the incident — each of these needs at least 20 characters: {0}.': {
        'fr': "Documentez l'incident — chacun de ces éléments a besoin d'au moins 20 caractères : {0}.",
        'es': 'Documenta el incidente: cada uno de estos necesita al menos 20 caracteres: {0}.',
    },
    'The mission report has been filed.': {
        'fr': 'Le rapport de mission a été déposé.',
        'es': 'El informe de la misión ha sido presentado.',
    },
    'File the mission report once every other objective passes.': {
        'fr': 'Déposez le rapport de mission une fois que tous les autres objectifs passent.',
        'es': 'Presenta el informe de la misión una vez que todos los demás objetivos pasen.',
    },
    'Report the flooding host and the flood type first.': {
        'fr': "Signalez d'abord l'hôte qui inonde et le type d'inondation.",
        'es': 'Reporta primero el host que inunda y el tipo de inundación.',
    },
    '{0} is not the flooding host — count packets per source address and see which host owns the burst.': {
        'fr': "{0} n'est pas l'hôte qui inonde — comptez les paquets par adresse source et voyez quel hôte possède la rafale.",
        'es': '{0} no es el host que inunda: cuenta los paquetes por dirección de origen y mira qué host posee la ráfaga.',
    },
    'That is not the kind of flood in this capture — look at what the flooding packets actually are (flags, handshake or none).': {
        'fr': "Ce n'est pas le type d'inondation de cette capture — regardez ce que les paquets inondants sont vraiment (drapeaux, poignée de main ou aucune).",
        'es': 'Ese no es el tipo de inundación de esta captura: mira qué son realmente los paquetes inundantes (banderas, handshake o ninguno).',
    },
    'You identified the flood: {0}, {1}.': {
        'fr': "Vous avez identifié l'inondation : {0}, {1}.",
        'es': 'Identificaste la inundación: {0}, {1}.',
    },
    'Every evidence card has been inspected.': {
        'fr': 'Chaque carte de preuve a été inspectée.',
        'es': 'Cada tarjeta de evidencia ha sido inspeccionada.',
    },
    'Inspect the remaining evidence card(s): {0} to go.': {
        'fr': 'Inspectez la/les carte(s) de preuve restante(s) : encore {0}.',
        'es': 'Inspecciona la(s) tarjeta(s) de evidencia restante(s): quedan {0}.',
    },
    'Every decision is correct.': {
        'fr': 'Chaque décision est correcte.',
        'es': 'Cada decisión es correcta.',
    },
    '{0} of {1} decisions are correct — re-read the evidence and reconsider.': {
        'fr': '{0} décisions sur {1} sont correctes — relisez les preuves et reconsidérez.',
        'es': '{0} de {1} decisiones son correctas: relee la evidencia y reconsidera.',
    },
    # ---- validators_devops.py ----
    'You ran trivy rootfs against the seeded vulnerable tarball.': {
        'fr': "Vous avez lancé trivy rootfs contre l'archive vulnérable préchargée.",
        'es': 'Ejecutaste trivy rootfs contra el tarball vulnerable precargado.',
    },
    'Run the scan: trivy rootfs --severity HIGH,CRITICAL ./vuln-rootfs.tar.gz.': {
        'fr': 'Lancez le scan : trivy rootfs --severity HIGH,CRITICAL ./vuln-rootfs.tar.gz.',
        'es': 'Ejecuta el escaneo: trivy rootfs --severity HIGH,CRITICAL ./vuln-rootfs.tar.gz.',
    },
    'You identified the critical CVE: {0} in {1}.': {
        'fr': 'Vous avez identifié la CVE critique : {0} dans {1}.',
        'es': 'Identificaste la CVE crítica: {0} en {1}.',
    },
    'Attest the critical CVE from the report — the CRITICAL row in zlib1g is CVE-2022-37434.': {
        'fr': 'Attestez la CVE critique depuis le rapport — la ligne CRITICAL dans zlib1g est CVE-2022-37434.',
        'es': 'Atestigua la CVE crítica desde el informe: la fila CRITICAL en zlib1g es CVE-2022-37434.',
    },
    'You determined the fixed version for {0}: {1}.': {
        'fr': 'Vous avez déterminé la version corrigée pour {0} : {1}.',
        'es': 'Determinaste la versión corregida para {0}: {1}.',
    },
    'Read the FIXED column for the critical CVE and attest the patched version.': {
        'fr': 'Lisez la colonne FIXED pour la CVE critique et attestez la version corrigée.',
        'es': 'Lee la columna FIXED para la CVE crítica y atestigua la versión parcheada.',
    },
    'You saved a machine-readable report of the scan.': {
        'fr': 'Vous avez enregistré un rapport du scan lisible par machine.',
        'es': 'Guardaste un informe del escaneo legible por máquina.',
    },
    'Save one: trivy rootfs --format json --output report.json ./vuln-rootfs.tar.gz.': {
        'fr': 'Enregistrez-en un : trivy rootfs --format json --output report.json ./vuln-rootfs.tar.gz.',
        'es': 'Guarda uno: trivy rootfs --format json --output report.json ./vuln-rootfs.tar.gz.',
    },
    'You wrote the remediation note: upgrade the packages and rebuild the image.': {
        'fr': "Vous avez écrit la note de remédiation : mettre à niveau les paquets et reconstruire l'image.",
        'es': 'Escribiste la nota de remediación: actualizar los paquetes y reconstruir la imagen.',
    },
    'Write remediation.md: which packages to upgrade, to which versions, and why the base image must be rebuilt.': {
        'fr': "Écrivez remediation.md : quels paquets mettre à niveau, vers quelles versions, et pourquoi l'image de base doit être reconstruite.",
        'es': 'Escribe remediation.md: qué paquetes actualizar, a qué versiones y por qué la imagen base debe reconstruirse.',
    },
    'You reviewed the seeded Terraform and the OPA policies.': {
        'fr': 'Vous avez examiné le Terraform préchargé et les politiques OPA.',
        'es': 'Revisaste el Terraform precargado y las políticas OPA.',
    },
    'Review the starting point: cat ~/policy-lab/main.tf and ls ~/policy-lab/policy/.': {
        'fr': 'Examinez le point de départ : cat ~/policy-lab/main.tf et ls ~/policy-lab/policy/.',
        'es': 'Revisa el punto de partida: cat ~/policy-lab/main.tf y ls ~/policy-lab/policy/.',
    },
    'You ran tfsec and triaged the findings{0}.': {
        'fr': 'Vous avez lancé tfsec et trié les constats{0}.',
        'es': 'Ejecutaste tfsec y clasificaste los hallazgos{0}.',
    },
    'Run the scanner: cd ~/policy-lab && tfsec .': {
        'fr': 'Lancez le scanner : cd ~/policy-lab && tfsec .',
        'es': 'Ejecuta el escáner: cd ~/policy-lab && tfsec .',
    },
    'You ran conftest against the OPA policies and read the denials.': {
        'fr': 'Vous avez lancé conftest contre les politiques OPA et lu les refus.',
        'es': 'Ejecutaste conftest contra las políticas OPA y leíste las denegaciones.',
    },
    'Run the policy check: conftest test --parser hcl2 -p policy/ main.tf.': {
        'fr': 'Lancez la vérification de politique : conftest test --parser hcl2 -p policy/ main.tf.',
        'es': 'Ejecuta la comprobación de políticas: conftest test --parser hcl2 -p policy/ main.tf.',
    },
    'You fixed main.tf: encrypted + versioned bucket, closed SSH, required tags.': {
        'fr': 'Vous avez corrigé main.tf : bucket chiffré + versionné, SSH fermé, étiquettes requises.',
        'es': 'Corregiste main.tf: bucket cifrado + versionado, SSH cerrado, etiquetas requeridas.',
    },
    'Fix main.tf: add server_side_encryption_configuration and versioning to the bucket, restrict the SSH ingress away from 0.0.0.0/0, and add Environment/Owner tags to both resources.': {
        'fr': "Corrigez main.tf : ajoutez server_side_encryption_configuration et le versioning au bucket, éloignez l'ingress SSH de 0.0.0.0/0, et ajoutez les étiquettes Environment/Owner aux deux ressources.",
        'es': 'Corrige main.tf: añade server_side_encryption_configuration y versioning al bucket, aleja el ingreso SSH de 0.0.0.0/0 y añade etiquetas Environment/Owner a ambos recursos.',
    },
    'Both gates are green: tfsec exits 0 and conftest reports 0 failures.': {
        'fr': 'Les deux portes sont vertes : tfsec sort avec 0 et conftest rapporte 0 échec.',
        'es': 'Ambas puertas están en verde: tfsec sale con 0 y conftest reporta 0 fallos.',
    },
    'Re-run both: tfsec . should exit 0, and conftest test --parser hcl2 -p policy/ main.tf should report 0 failures.': {
        'fr': 'Relancez les deux : tfsec . devrait sortir avec 0, et conftest test --parser hcl2 -p policy/ main.tf devrait rapporter 0 échec.',
        'es': 'Vuelve a ejecutar ambos: tfsec . debería salir con 0 y conftest test --parser hcl2 -p policy/ main.tf debería reportar 0 fallos.',
    },
    # ---- validators_k8s.py ----
    'You surveyed the cluster control plane and its 3 nodes.': {
        'fr': 'Vous avez inspecté le plan de contrôle du cluster et ses 3 nœuds.',
        'es': 'Inspeccionaste el plano de control del clúster y sus 3 nodos.',
    },
    'Survey the cluster first: kubectl cluster-info and kubectl get nodes.': {
        'fr': "Inspectez d'abord le cluster : kubectl cluster-info et kubectl get nodes.",
        'es': 'Inspecciona primero el clúster: kubectl cluster-info y kubectl get nodes.',
    },
    'Deployment {0} is running.': {
        'fr': 'Le Deployment {0} tourne.',
        'es': 'El Deployment {0} está en ejecución.',
    },
    'No deployment has been created yet.': {
        'fr': "Aucun déploiement n'a encore été créé.",
        'es': 'Aún no se ha creado ningún despliegue.',
    },
    '{0} on port {1}': {
        'fr': '{0} sur le port {1}',
        'es': '{0} en el puerto {1}',
    },
    ' (NodePort {0})': {
        'fr': ' (NodePort {0})',
        'es': ' (NodePort {0})',
    },
    'Service {0} exposes the app: {1}.': {
        'fr': "Le Service {0} expose l'application : {1}.",
        'es': 'El Service {0} expone la aplicación: {1}.',
    },
    'The deployment is not exposed by a Service yet.': {
        'fr': "Le déploiement n'est pas encore exposé par un Service.",
        'es': 'El despliegue aún no está expuesto por un Service.',
    },
    'Deployment {0} is running {1} replicas.': {
        'fr': 'Le Deployment {0} tourne avec {1} réplicas.',
        'es': 'El Deployment {0} está en ejecución con {1} réplicas.',
    },
    'Only {0} replica(s) running — scale to at least 3.': {
        'fr': 'Seulement {0} réplica(s) en cours — passez à au moins 3.',
        'es': 'Solo {0} réplica(s) en ejecución: escala a al menos 3.',
    },
    'The deployment has not been scaled yet.': {
        'fr': "Le déploiement n'a pas encore été mis à l'échelle.",
        'es': 'El despliegue aún no se ha escalado.',
    },
    'ConfigMap {0} and Secret {1} are in place.': {
        'fr': 'ConfigMap {0} et Secret {1} sont en place.',
        'es': 'ConfigMap {0} y Secret {1} están en su lugar.',
    },
    'Still missing: {0}. (kubectl apply -f app-config.yaml)': {
        'fr': 'Encore manquant : {0}. (kubectl apply -f app-config.yaml)',
        'es': 'Aún falta: {0}. (kubectl apply -f app-config.yaml)',
    },
    'Root cause found: the payment-api container exits because DATABASE_URL is not set. The image pulled fine — this is a config problem, not an image problem.': {
        'fr': "Cause racine trouvée : le conteneur payment-api sort parce que DATABASE_URL n'est pas défini. L'image s'est téléchargée sans problème — c'est un problème de config, pas d'image.",
        'es': 'Causa raíz encontrada: el contenedor payment-api sale porque DATABASE_URL no está definido. La imagen se descargó bien: es un problema de configuración, no de imagen.',
    },
    'kubectl describe pod <name>': {
        'fr': 'kubectl describe pod <name>',
        'es': 'kubectl describe pod <name>',
    },
    'kubectl logs <name>': {
        'fr': 'kubectl logs <name>',
        'es': 'kubectl logs <name>',
    },
    'Diagnose the crashing pod with: {0}.': {
        'fr': 'Diagnostiquez le pod qui plante avec : {0}.',
        'es': 'Diagnostica el pod que falla con: {0}.',
    },
    'The payment-api pod is Running: DATABASE_URL now comes from the app-secret Secret.': {
        'fr': 'Le pod payment-api est Running : DATABASE_URL vient désormais du Secret app-secret.',
        'es': 'El pod payment-api está Running: DATABASE_URL ahora viene del Secret app-secret.',
    },
    'The pod is still crashing. It needs DATABASE_URL from a Secret — try kubectl apply -f payment-api-fixed.yaml.': {
        'fr': 'Le pod plante encore. Il a besoin de DATABASE_URL depuis un Secret — essayez kubectl apply -f payment-api-fixed.yaml.',
        'es': 'El pod sigue fallando. Necesita DATABASE_URL desde un Secret: prueba kubectl apply -f payment-api-fixed.yaml.',
    },
    'Your deployment and service are cleaned up.': {
        'fr': 'Votre déploiement et votre service sont nettoyés.',
        'es': 'Tu despliegue y tu servicio están limpios.',
    },
    'deployment notes-app': {
        'fr': 'deployment notes-app',
        'es': 'deployment notes-app',
    },
    'service notes-app': {
        'fr': 'service notes-app',
        'es': 'service notes-app',
    },
    'Still to delete: {0}.': {
        'fr': 'Encore à supprimer : {0}.',
        'es': 'Aún por eliminar: {0}.',
    },
    # ---- validators_linux.py ----
    '<name>': {
        'fr': '<name>',
        'es': '<name>',
    },
    "Create the user (useradd -m {0}) in the practice root, then press 'I did this'.": {
        'fr': "Créez l'utilisateur (useradd -m {0}) dans la racine de pratique, puis cliquez sur « Je l'ai fait ».",
        'es': 'Crea el usuario (useradd -m {0}) en la raíz de práctica y luego pulsa «Ya lo hice».',
    },
    '{0} is not in the attested passwd entries.': {
        'fr': "{0} n'est pas dans les entrées passwd attestées.",
        'es': '{0} no está en las entradas passwd atestiguadas.',
    },
    'User {0} exists in the practice passwd database.': {
        'fr': "L'utilisateur {0} existe dans la base passwd de pratique.",
        'es': 'El usuario {0} existe en la base de datos passwd de práctica.',
    },
    "Create the group (groupadd {0}), then press 'I did this'.": {
        'fr': "Créez le groupe (groupadd {0}), puis cliquez sur « Je l'ai fait ».",
        'es': 'Crea el grupo (groupadd {0}) y luego pulsa «Ya lo hice».',
    },
    '{0} is not in the attested group entries.': {
        'fr': "{0} n'est pas dans les entrées group attestées.",
        'es': '{0} no está en las entradas group atestiguadas.',
    },
    'Group {0} exists in the practice group database.': {
        'fr': 'Le groupe {0} existe dans la base group de pratique.',
        'es': 'El grupo {0} existe en la base de datos group de práctica.',
    },
    "Add {0} to {1} (usermod -aG {2} {3}), then press 'I did this'.": {
        'fr': "Ajoutez {0} à {1} (usermod -aG {2} {3}), puis cliquez sur « Je l'ai fait ».",
        'es': 'Añade {0} a {1} (usermod -aG {2} {3}) y luego pulsa «Ya lo hice».',
    },
    'Attested memberships show {0} is not in {1}.': {
        'fr': "Les appartenances attestées montrent que {0} n'est pas dans {1}.",
        'es': 'Las membresías atestiguadas muestran que {0} no está en {1}.',
    },
    'The attested id output does not mention {0}.': {
        'fr': 'La sortie id attestée ne mentionne pas {0}.',
        'es': 'La salida id atestiguada no menciona {0}.',
    },
    '{0} is a member of {1}.': {
        'fr': '{0} est membre de {1}.',
        'es': '{0} es miembro de {1}.',
    },
    '<file>': {
        'fr': '<file>',
        'es': '<file>',
    },
    "Validate the sudoers drop-in (visudo -c -f {0}), then press 'I did this'.": {
        'fr': "Validez le drop-in sudoers (visudo -c -f {0}), puis cliquez sur « Je l'ai fait ».",
        'es': 'Valida el drop-in de sudoers (visudo -c -f {0}) y luego pulsa «Ya lo hice».',
    },
    "The attested visudo output does not report 'parsed OK'.": {
        'fr': "La sortie visudo attestée ne rapporte pas 'parsed OK'.",
        'es': "La salida visudo atestiguada no reporta 'parsed OK'.",
    },
    'Sudoers drop-in {0} passes visudo syntax check.': {
        'fr': 'Le drop-in sudoers {0} passe la vérification de syntaxe visudo.',
        'es': 'El drop-in de sudoers {0} pasa la comprobación de sintaxis de visudo.',
    },
    '<user>': {
        'fr': '<user>',
        'es': '<user>',
    },
    "Grant {0} least-privilege sudo in sudoers.d, then press 'I did this'.": {
        'fr': "Accordez à {0} un sudo au moindre privilège dans sudoers.d, puis cliquez sur « Je l'ai fait ».",
        'es': 'Concede a {0} sudo de mínimo privilegio en sudoers.d y luego pulsa «Ya lo hice».',
    },
    'a privilege specification': {
        'fr': 'une spécification de privilège',
        'es': 'una especificación de privilegio',
    },
    'The attested sudoers content is missing: {0}.': {
        'fr': 'Le contenu sudoers attesté manque : {0}.',
        'es': 'Al contenido sudoers atestiguado le falta: {0}.',
    },
    'Sudoers entry for {0} is in place.': {
        'fr': "L'entrée sudoers pour {0} est en place.",
        'es': 'La entrada sudoers para {0} está en su lugar.',
    },
    "Run sudo -l to list your real sudo privileges, then press 'I did this'.": {
        'fr': "Lancez sudo -l pour lister vos vrais privilèges sudo, puis cliquez sur « Je l'ai fait ».",
        'es': 'Ejecuta sudo -l para listar tus privilegios sudo reales y luego pulsa «Ya lo hice».',
    },
    "The attested sudo -l output does not show '{0}'.": {
        'fr': "La sortie sudo -l attestée ne montre pas '{0}'.",
        'es': "La salida sudo -l atestiguada no muestra '{0}'.",
    },
    'You listed your real sudo privileges with sudo -l.': {
        'fr': 'Vous avez listé vos vrais privilèges sudo avec sudo -l.',
        'es': 'Listaste tus privilegios sudo reales con sudo -l.',
    },
    'Mode for {0} is {1}, expected {2}.': {
        'fr': 'Mode pour {0} : {1}, attendu {2}.',
        'es': 'Modo para {0}: {1}, esperado {2}.',
    },
    "Lock down the secret (chmod 600), then press 'I did this'.": {
        'fr': "Verrouillez le secret (chmod 600), puis cliquez sur « Je l'ai fait ».",
        'es': 'Bloquea el secreto (chmod 600) y luego pulsa «Ya lo hice».',
    },
    '{0} is mode {1}: owner read/write only.': {
        'fr': '{0} est en mode {1} : lecture/écriture propriétaire seulement.',
        'es': '{0} está en modo {1}: solo lectura/escritura del propietario.',
    },
    "Make the script executable (chmod 755), then press 'I did this'.": {
        'fr': "Rendez le script exécutable (chmod 755), puis cliquez sur « Je l'ai fait ».",
        'es': 'Haz el script ejecutable (chmod 755) y luego pulsa «Ya lo hice».',
    },
    '{0} is mode {1}: executable by everyone.': {
        'fr': '{0} est en mode {1} : exécutable par tout le monde.',
        'es': '{0} está en modo {1}: ejecutable por todos.',
    },
    '<dir>': {
        'fr': '<dir>',
        'es': '<dir>',
    },
    "Set up the shared directory (chgrp + chmod 2770 on {0}), then press 'I did this'.": {
        'fr': "Configurez le répertoire partagé (chgrp + chmod 2770 sur {0}), puis cliquez sur « Je l'ai fait ».",
        'es': 'Configura el directorio compartido (chgrp + chmod 2770 en {0}) y luego pulsa «Ya lo hice».',
    },
    'Mode for {0} is {1}, expected {2} (setgid).': {
        'fr': 'Mode pour {0} : {1}, attendu {2} (setgid).',
        'es': 'Modo para {0}: {1}, esperado {2} (setgid).',
    },
    'unknown': {
        'fr': 'inconnu',
        'es': 'desconocido',
    },
    'Group for {0} is {1}, expected {2}.': {
        'fr': 'Groupe pour {0} : {1}, attendu {2}.',
        'es': 'Grupo para {0}: {1}, esperado {2}.',
    },
    '{0} is a setgid group directory owned by {1}.': {
        'fr': '{0} est un répertoire de groupe setgid appartenant à {1}.',
        'es': '{0} es un directorio de grupo setgid propiedad de {1}.',
    },
    "Add the ACL entry (setfacl -m ... {0}), then press 'I did this'.": {
        'fr': "Ajoutez l'entrée ACL (setfacl -m ... {0}), puis cliquez sur « Je l'ai fait ».",
        'es': 'Añade la entrada ACL (setfacl -m ... {0}) y luego pulsa «Ya lo hice».',
    },
    'The attested getfacl output is missing: {0}.': {
        'fr': 'La sortie getfacl attestée manque : {0}.',
        'es': 'A la salida getfacl atestiguada le falta: {0}.',
    },
    'ACL entries are set on {0}.': {
        'fr': 'Les entrées ACL sont définies sur {0}.',
        'es': 'Las entradas ACL están definidas en {0}.',
    },
    "Set the sticky bit on the dropbox (chmod 1777), then press 'I did this'.": {
        'fr': "Définissez le bit sticky sur la boîte de dépôt (chmod 1777), puis cliquez sur « Je l'ai fait ».",
        'es': 'Define el bit sticky en el buzón (chmod 1777) y luego pulsa «Ya lo hice».',
    },
    '{0} is mode {1}: sticky bit set.': {
        'fr': '{0} est en mode {1} : bit sticky défini.',
        'es': '{0} está en modo {1}: bit sticky definido.',
    },
    "Read the starter sshd_config first (cat ~/ssh-lab/sshd_config), then press 'I did this'.": {
        'fr': "Lisez d'abord le sshd_config de départ (cat ~/ssh-lab/sshd_config), puis cliquez sur « Je l'ai fait ».",
        'es': 'Lee primero el sshd_config inicial (cat ~/ssh-lab/sshd_config) y luego pulsa «Ya lo hice».',
    },
    'You reviewed the SSH daemon configuration.': {
        'fr': 'Vous avez examiné la configuration du démon SSH.',
        'es': 'Revisaste la configuración del demonio SSH.',
    },
    "Generate a key pair (ssh-keygen -t ed25519), then press 'I did this'.": {
        'fr': "Générez une paire de clés (ssh-keygen -t ed25519), puis cliquez sur « Je l'ai fait ».",
        'es': 'Genera un par de claves (ssh-keygen -t ed25519) y luego pulsa «Ya lo hice».',
    },
    'The attested key files do not include {0}.': {
        'fr': "Les fichiers de clés attestés n'incluent pas {0}.",
        'es': 'Los archivos de clave atestiguados no incluyen {0}.',
    },
    'Key pair {0} generated.': {
        'fr': 'Paire de clés {0} générée.',
        'es': 'Par de claves {0} generado.',
    },
    "Harden ~/ssh-lab/sshd_config (port, PasswordAuthentication, PermitRootLogin), then press 'I did this'.": {
        'fr': "Durcissez ~/ssh-lab/sshd_config (port, PasswordAuthentication, PermitRootLogin), puis cliquez sur « Je l'ai fait ».",
        'es': 'Endurece ~/ssh-lab/sshd_config (port, PasswordAuthentication, PermitRootLogin) y luego pulsa «Ya lo hice».',
    },
    'sshd -T shows wrong values for: {0}.': {
        'fr': 'sshd -T montre de mauvaises valeurs pour : {0}.',
        'es': 'sshd -T muestra valores incorrectos para: {0}.',
    },
    '{0} (got {1}, want {2})': {
        'fr': '{0} (obtenu {1}, attendu {2})',
        'es': '{0} (obtenido {1}, esperado {2})',
    },
    'unset': {
        'fr': 'non défini',
        'es': 'sin definir',
    },
    'sshd_config is hardened: high port, key-only auth, no root login.': {
        'fr': 'sshd_config est durci : port élevé, authentification par clé seulement, pas de connexion root.',
        'es': 'sshd_config está endurecido: puerto alto, autenticación solo con clave, sin inicio de sesión root.',
    },
    "Start sshd on port {0} and confirm it listens (ss -tlnp), then press 'I did this'.": {
        'fr': "Démarrez sshd sur le port {0} et confirmez qu'il écoute (ss -tlnp), puis cliquez sur « Je l'ai fait ».",
        'es': 'Inicia sshd en el puerto {0} y confirma que escucha (ss -tlnp), luego pulsa «Ya lo hice».',
    },
    'The attested output shows nothing listening on port {0}.': {
        'fr': 'La sortie attestée ne montre rien en écoute sur le port {0}.',
        'es': 'La salida atestiguada no muestra nada escuchando en el puerto {0}.',
    },
    'sshd is listening on port {0}.': {
        'fr': 'sshd écoute sur le port {0}.',
        'es': 'sshd escucha en el puerto {0}.',
    },
    "Log in with your key (ssh -p 2222 student@localhost 'echo {0}'), then press 'I did this'.": {
        'fr': "Connectez-vous avec votre clé (ssh -p 2222 student@localhost 'echo {0}'), puis cliquez sur « Je l'ai fait ».",
        'es': "Inicia sesión con tu clave (ssh -p 2222 student@localhost 'echo {0}') y luego pulsa «Ya lo hice».",
    },
    "The attested login output does not contain the marker '{0}'.": {
        'fr': "La sortie de connexion attestée ne contient pas le marqueur '{0}'.",
        'es': "La salida de inicio de sesión atestiguada no contiene el marcador '{0}'.",
    },
    'Key-based login to loopback succeeded — password auth is off and keys work.': {
        'fr': "Connexion par clé au loopback réussie — l'authentification par mot de passe est désactivée et les clés fonctionnent.",
        'es': 'Inicio de sesión con clave al loopback exitoso: la autenticación por contraseña está desactivada y las claves funcionan.',
    },
    "Write your ruleset to ~/firewall/rules.nft, then press 'I did this'.": {
        'fr': "Écrivez votre jeu de règles dans ~/firewall/rules.nft, puis cliquez sur « Je l'ai fait ».",
        'es': 'Escribe tu conjunto de reglas en ~/firewall/rules.nft y luego pulsa «Ya lo hice».',
    },
    'Only {0} rule lines attested — write at least {1}.': {
        'fr': 'Seulement {0} lignes de règles attestées — écrivez-en au moins {1}.',
        'es': 'Solo {0} líneas de reglas atestiguadas: escribe al menos {1}.',
    },
    'A firewall ruleset is written to ~/firewall/rules.nft.': {
        'fr': 'Un jeu de règles de pare-feu est écrit dans ~/firewall/rules.nft.',
        'es': 'Un conjunto de reglas de cortafuegos está escrito en ~/firewall/rules.nft.',
    },
    "Run check-firewall until it passes, then press 'I did this'.": {
        'fr': "Lancez check-firewall jusqu'à ce qu'il passe, puis cliquez sur « Je l'ai fait ».",
        'es': 'Ejecuta check-firewall hasta que pase y luego pulsa «Ya lo hice».',
    },
    'The attested check-firewall output does not report ALL CHECKS PASSED.': {
        'fr': 'La sortie check-firewall attestée ne rapporte pas ALL CHECKS PASSED.',
        'es': 'La salida check-firewall atestiguada no reporta ALL CHECKS PASSED.',
    },
    'check-firewall validates your ruleset: syntax and semantics pass.': {
        'fr': 'check-firewall valide votre jeu de règles : syntaxe et sémantique passent.',
        'es': 'check-firewall valida tu conjunto de reglas: sintaxis y semántica pasan.',
    },
    "Set a default-deny policy in the ruleset, then press 'I did this'.": {
        'fr': "Définissez une politique de refus par défaut dans le jeu de règles, puis cliquez sur « Je l'ai fait ».",
        'es': 'Define una política de denegación por defecto en el conjunto de reglas y luego pulsa «Ya lo hice».',
    },
    'The attested ruleset is missing a default deny ({0}).': {
        'fr': 'Il manque un refus par défaut au jeu de règles attesté ({0}).',
        'es': 'Al conjunto de reglas atestiguado le falta una denegación por defecto ({0}).',
    },
    'Default-deny policy is in place: unmatched traffic is dropped.': {
        'fr': 'Politique de refus par défaut en place : le trafic non correspondant est abandonné.',
        'es': 'Política de denegación por defecto en su lugar: el tráfico sin coincidencia se descarta.',
    },
    "Allow SSH on port {0} for the management network, then press 'I did this'.": {
        'fr': "Autorisez SSH sur le port {0} pour le réseau de gestion, puis cliquez sur « Je l'ai fait ».",
        'es': 'Permite SSH en el puerto {0} para la red de gestión y luego pulsa «Ya lo hice».',
    },
    'The attested ruleset does not accept TCP port {0}.': {
        'fr': "Le jeu de règles attesté n'accepte pas le port TCP {0}.",
        'es': 'El conjunto de reglas atestiguado no acepta el puerto TCP {0}.',
    },
    'Management SSH (port {0}) is explicitly allowed.': {
        'fr': 'SSH de gestion (port {0}) explicitement autorisé.',
        'es': 'SSH de gestión (puerto {0}) explícitamente permitido.',
    },
    '<svc>': {
        'fr': '<svc>',
        'es': '<svc>',
    },
    "Read the {0} logs (supervisorctl tail {1}), then press 'I did this'.": {
        'fr': "Lisez les journaux {0} (supervisorctl tail {1}), puis cliquez sur « Je l'ai fait ».",
        'es': 'Lee los registros {0} (supervisorctl tail {1}) y luego pulsa «Ya lo hice».',
    },
    'service': {
        'fr': 'service',
        'es': 'servicio',
    },
    'No log excerpt attested for {0}.': {
        'fr': 'Aucun extrait de journal attesté pour {0}.',
        'es': 'Sin extracto de registro atestiguado para {0}.',
    },
    'You read the {0} logs — the error is visible there.': {
        'fr': "Vous avez lu les journaux {0} — l'erreur y est visible.",
        'es': 'Leíste los registros {0}: el error es visible ahí.',
    },
    'Attested supervisorctl status does not show {0} RUNNING.': {
        'fr': 'Le statut supervisorctl attesté ne montre pas {0} RUNNING.',
        'es': 'El estado supervisorctl atestiguado no muestra {0} RUNNING.',
    },
    '{0} is RUNNING under supervisord.': {
        'fr': '{0} est RUNNING sous supervisord.',
        'es': '{0} está RUNNING bajo supervisord.',
    },
    "Fix the web service config and get it RUNNING, then press 'I did this'.": {
        'fr': "Corrigez la config du service web et mettez-le RUNNING, puis cliquez sur « Je l'ai fait ».",
        'es': 'Corrige la configuración del servicio web y ponlo RUNNING, luego pulsa «Ya lo hice».',
    },
    "Fix the worker service config and get it RUNNING, then press 'I did this'.": {
        'fr': "Corrigez la config du service worker et mettez-le RUNNING, puis cliquez sur « Je l'ai fait ».",
        'es': 'Corrige la configuración del servicio worker y ponlo RUNNING, luego pulsa «Ya lo hice».',
    },
    "Fix the cache service config and get it RUNNING, then press 'I did this'.": {
        'fr': "Corrigez la config du service cache et mettez-le RUNNING, puis cliquez sur « Je l'ai fait ».",
        'es': 'Corrige la configuración del servicio cache y ponlo RUNNING, luego pulsa «Ya lo hice».',
    },
    "Write down the root cause of each failure, then press 'I did this'.": {
        'fr': "Notez la cause racine de chaque panne, puis cliquez sur « Je l'ai fait ».",
        'es': 'Anota la causa raíz de cada fallo y luego pulsa «Ya lo hice».',
    },
    'The attested diagnoses miss the root cause for: {0}.': {
        'fr': 'Les diagnostics attestés manquent la cause racine pour : {0}.',
        'es': 'A los diagnósticos atestiguados les falta la causa raíz para: {0}.',
    },
    'All three root causes correctly diagnosed.': {
        'fr': 'Les trois causes racines correctement diagnostiquées.',
        'es': 'Las tres causas raíz correctamente diagnosticadas.',
    },
    "Write your crontab to ~/cron/jobs.cron, then press 'I did this'.": {
        'fr': "Écrivez votre crontab dans ~/cron/jobs.cron, puis cliquez sur « Je l'ai fait ».",
        'es': 'Escribe tu crontab en ~/cron/jobs.cron y luego pulsa «Ya lo hice».',
    },
    'Only {0} valid job lines attested — schedule at least {1}.': {
        'fr': 'Seulement {0} lignes de tâches valides attestées — planifiez-en au moins {1}.',
        'es': 'Solo {0} líneas de tareas válidas atestiguadas: programa al menos {1}.',
    },
    'Your crontab schedules the required jobs.': {
        'fr': 'Votre crontab planifie les tâches requises.',
        'es': 'Tu crontab programa las tareas requeridas.',
    },
    "Double-check every crontab line parses, then press 'I did this'.": {
        'fr': "Vérifiez que chaque ligne crontab s'analyse, puis cliquez sur « Je l'ai fait ».",
        'es': 'Comprueba que cada línea crontab se analiza y luego pulsa «Ya lo hice».',
    },
    'These crontab lines do not parse: {0}.': {
        'fr': "Ces lignes crontab ne s'analysent pas : {0}.",
        'es': 'Estas líneas crontab no se analizan: {0}.',
    },
    'Every crontab line is syntactically valid.': {
        'fr': 'Chaque ligne crontab est syntaxiquement valide.',
        'es': 'Cada línea crontab es sintácticamente válida.',
    },
    "Start the scheduler (supercronic ~/cron/jobs.cron &), then press 'I did this'.": {
        'fr': "Démarrez le planificateur (supercronic ~/cron/jobs.cron &), puis cliquez sur « Je l'ai fait ».",
        'es': 'Inicia el programador (supercronic ~/cron/jobs.cron &) y luego pulsa «Ya lo hice».',
    },
    'The attested process list does not show supercronic running.': {
        'fr': 'La liste de processus attestée ne montre pas supercronic en cours.',
        'es': 'La lista de procesos atestiguada no muestra supercronic en ejecución.',
    },
    'The supercronic scheduler is running as your user.': {
        'fr': 'Le planificateur supercronic tourne sous votre utilisateur.',
        'es': 'El programador supercronic se ejecuta como tu usuario.',
    },
    "Wait for the job to write {0}, then press 'I did this'.": {
        'fr': "Attendez que la tâche écrive {0}, puis cliquez sur « Je l'ai fait ».",
        'es': 'Espera a que la tarea escriba {0} y luego pulsa «Ya lo hice».',
    },
    'No output attested for {0} — the job has not run yet.': {
        'fr': "Aucune sortie attestée pour {0} — la tâche n'a pas encore tourné.",
        'es': 'Sin salida atestiguada para {0}: la tarea aún no se ha ejecutado.',
    },
    "The attested {0} does not contain '{1}'.": {
        'fr': "Le {0} attesté ne contient pas '{1}'.",
        'es': "El {0} atestiguado no contiene '{1}'.",
    },
    'Scheduled job ran and wrote {0}.': {
        'fr': 'La tâche planifiée a tourné et écrit {0}.',
        'es': 'La tarea programada se ejecutó y escribió {0}.',
    },
    "Open the auth log (cat ~/audit/auth.log), then press 'I did this'.": {
        'fr': "Ouvrez le journal d'authentification (cat ~/audit/auth.log), puis cliquez sur « Je l'ai fait ».",
        'es': 'Abre el registro de autenticación (cat ~/audit/auth.log) y luego pulsa «Ya lo hice».',
    },
    'You reviewed the authentication log.': {
        'fr': "Vous avez examiné le journal d'authentification.",
        'es': 'Revisaste el registro de autenticación.',
    },
    "Find the IP with the most failed logins, then press 'I did this'.": {
        'fr': "Trouvez l'IP avec le plus de connexions échouées, puis cliquez sur « Je l'ai fait ».",
        'es': 'Encuentra la IP con más inicios de sesión fallidos y luego pulsa «Ya lo hice».',
    },
    'The attested top offender is not {0}.': {
        'fr': "Le pire contrevenant attesté n'est pas {0}.",
        'es': 'El mayor infractor atestiguado no es {0}.',
    },
    '{0} is the brute-force source.': {
        'fr': '{0} est la source de force brute.',
        'es': '{0} es la fuente de fuerza bruta.',
    },
    '<ip>': {
        'fr': '<ip>',
        'es': '<ip>',
    },
    "Count the failed logins from {0}, then press 'I did this'.": {
        'fr': "Comptez les connexions échouées depuis {0}, puis cliquez sur « Je l'ai fait ».",
        'es': 'Cuenta los inicios de sesión fallidos desde {0} y luego pulsa «Ya lo hice».',
    },
    'Attested count for {0} is {1} — recount (grep -c).': {
        'fr': 'Le compte attesté pour {0} est {1} — recomptez (grep -c).',
        'es': 'El conteo atestiguado para {0} es {1}: vuelve a contar (grep -c).',
    },
    '{0} made at least {1} failed attempts.': {
        'fr': '{0} a fait au moins {1} tentatives échouées.',
        'es': '{0} hizo al menos {1} intentos fallidos.',
    },
    "Test the sshd filter (fail2ban-regex ~/audit/auth.log /etc/fail2ban/filter.d/sshd.conf), then press 'I did this'.": {
        'fr': "Testez le filtre sshd (fail2ban-regex ~/audit/auth.log /etc/fail2ban/filter.d/sshd.conf), puis cliquez sur « Je l'ai fait ».",
        'es': 'Prueba el filtro sshd (fail2ban-regex ~/audit/auth.log /etc/fail2ban/filter.d/sshd.conf) y luego pulsa «Ya lo hice».',
    },
    'fail2ban-regex matched only {0} lines — expected at least {1}.': {
        'fr': "fail2ban-regex n'a correspondu qu'à {0} lignes — au moins {1} attendues.",
        'es': 'fail2ban-regex coincidió solo con {0} líneas: se esperaban al menos {1}.',
    },
    'The real sshd filter matches the attack lines.': {
        'fr': "Le vrai filtre sshd correspond aux lignes d'attaque.",
        'es': 'El filtro sshd real coincide con las líneas de ataque.',
    },
    "Write ~/audit/jail.local with bantime/findtime/maxretry, then press 'I did this'.": {
        'fr': "Écrivez ~/audit/jail.local avec bantime/findtime/maxretry, puis cliquez sur « Je l'ai fait ».",
        'es': 'Escribe ~/audit/jail.local con bantime/findtime/maxretry y luego pulsa «Ya lo hice».',
    },
    '{0} = {1}': {
        'fr': '{0} = {1}',
        'es': '{0} = {1}',
    },
    'jail.local is missing or misconfigures: {0}.': {
        'fr': 'jail.local manque ou configure mal : {0}.',
        'es': 'A jail.local le falta o configura mal: {0}.',
    },
    'jail.local sets a sane sshd jail policy.': {
        'fr': 'jail.local définit une politique de jail sshd sensée.',
        'es': 'jail.local define una política de jail sshd sensata.',
    },
    "List the IPs your jail would ban, then press 'I did this'.": {
        'fr': "Listez les IP que votre jail bannirait, puis cliquez sur « Je l'ai fait ».",
        'es': 'Lista las IP que tu jail prohibiría y luego pulsa «Ya lo hice».',
    },
    'Attested ban list {0} does not match the expected {1}.': {
        'fr': 'La liste de bannissement attestée {0} ne correspond pas à celle attendue {1}.',
        'es': 'La lista de prohibición atestiguada {0} no coincide con la esperada {1}.',
    },
    'Your jail would ban exactly: {0}.': {
        'fr': 'Votre jail bannirait exactement : {0}.',
        'es': 'Tu jail prohibiría exactamente: {0}.',
    },
    "Run ~/posture-check and read every FAIL, then press 'I did this'.": {
        'fr': "Lancez ~/posture-check et lisez chaque FAIL, puis cliquez sur « Je l'ai fait ».",
        'es': 'Ejecuta ~/posture-check y lee cada FAIL, luego pulsa «Ya lo hice».',
    },
    'You have the full failure list — now fix them one by one.': {
        'fr': 'Vous avez la liste complète des échecs — corrigez-les maintenant un par un.',
        'es': 'Tienes la lista completa de fallos: ahora corrígelos uno por uno.',
    },
    'posture-check still reports {0}: {1}.': {
        'fr': 'posture-check rapporte encore {0} : {1}.',
        'es': 'posture-check sigue reportando {0}: {1}.',
    },
    "Posture check '{0}' passes.": {
        'fr': "Le contrôle de posture '{0}' passe.",
        'es': "La comprobación de postura '{0}' pasa.",
    },
    'Harden ~/ssh-lab/sshd_config until posture-check passes ssh_hardened.': {
        'fr': "Durcissez ~/ssh-lab/sshd_config jusqu'à ce que posture-check passe ssh_hardened.",
        'es': 'Endurece ~/ssh-lab/sshd_config hasta que posture-check pase ssh_hardened.',
    },
    'Restrict the contractors sudoers drop-in until posture-check passes sudoers_restricted.': {
        'fr': "Limitez le drop-in sudoers des entrepreneurs jusqu'à ce que posture-check passe sudoers_restricted.",
        'es': 'Restringe el drop-in sudoers de los contratistas hasta que posture-check pase sudoers_restricted.',
    },
    'Fix the file permissions until posture-check passes secret_perms.': {
        'fr': "Corrigez les permissions de fichiers jusqu'à ce que posture-check passe secret_perms.",
        'es': 'Corrige los permisos de archivos hasta que posture-check pase secret_perms.',
    },
    'Write a passing firewall ruleset until posture-check passes firewall_checked.': {
        'fr': "Écrivez un jeu de règles de pare-feu qui passe jusqu'à ce que posture-check passe firewall_checked.",
        'es': 'Escribe un conjunto de reglas de cortafuegos que pase hasta que posture-check pase firewall_checked.',
    },
    'Remove the world-writable cron entry until posture-check passes cron_clean.': {
        'fr': "Retirez l'entrée cron inscriptible par tous jusqu'à ce que posture-check passe cron_clean.",
        'es': 'Elimina la entrada cron escribible por todos hasta que posture-check pase cron_clean.',
    },
    "Run posture-check until every check passes, then press 'I did this'.": {
        'fr': "Lancez posture-check jusqu'à ce que chaque contrôle passe, puis cliquez sur « Je l'ai fait ».",
        'es': 'Ejecuta posture-check hasta que cada comprobación pase y luego pulsa «Ya lo hice».',
    },
    'Still failing: {0}.': {
        'fr': 'Échoue encore : {0}.',
        'es': 'Sigue fallando: {0}.',
    },
    'Only {0} checks attested — expected {1}.': {
        'fr': 'Seulement {0} contrôles attestés — {1} attendus.',
        'es': 'Solo {0} comprobaciones atestiguadas: se esperaban {1}.',
    },
    'POSTURE: HARDENED — all {0} checks pass.': {
        'fr': 'POSTURE : DURCIE — les {0} contrôles passent.',
        'es': 'POSTURA: ENDURECIDA — las {0} comprobaciones pasan.',
    },
    # ---- validators_python.py ----
    'You counted {0} failed logins.': {
        'fr': 'Vous avez compté {0} connexions échouées.',
        'es': 'Contaste {0} inicios de sesión fallidos.',
    },
    "That count ({0}) does not match the log — recount the 'Login failed' lines in loganalysis/auth.log.": {
        'fr': "Ce compte ({0}) ne correspond pas au journal — recomptez les lignes 'Login failed' dans loganalysis/auth.log.",
        'es': "Ese conteo ({0}) no coincide con el registro: vuelve a contar las líneas 'Login failed' en loganalysis/auth.log.",
    },
    "Count the failed logins: sum(1 for l in open('loganalysis/auth.log') if 'Login failed' in l).": {
        'fr': "Comptez les connexions échouées : sum(1 for l in open('loganalysis/auth.log') if 'Login failed' in l).",
        'es': "Cuenta los inicios de sesión fallidos: sum(1 for l in open('loganalysis/auth.log') if 'Login failed' in l).",
    },
    'You pinned the brute-forcer: {0} ({1} failed attempts).': {
        'fr': "Vous avez cerné l'auteur de la force brute : {0} ({1} tentatives échouées).",
        'es': 'Identificaste al autor de la fuerza bruta: {0} ({1} intentos fallidos).',
    },
    'Extract the source IPs of the failed logins with re and set() — one IP dominates the list.': {
        'fr': 'Extrayez les IP sources des connexions échouées avec re et set() — une IP domine la liste.',
        'es': 'Extrae las IP de origen de los inicios de sesión fallidos con re y set(): una IP domina la lista.',
    },
    "'{0}' is the most-targeted account ({1} failed attempts).": {
        'fr': "'{0}' est le compte le plus ciblé ({1} tentatives échouées).",
        'es': "'{0}' es la cuenta más atacada ({1} intentos fallidos).",
    },
    "'{0}' is not the most-targeted account — tally the usernames on failed logins.": {
        'fr': "'{0}' n'est pas le compte le plus ciblé — comptez les noms d'utilisateur sur les connexions échouées.",
        'es': "'{0}' no es la cuenta más atacada: cuenta los nombres de usuario en los inicios de sesión fallidos.",
    },
    'Count failed logins per username (collections.Counter) — which account is hit most?': {
        'fr': "Comptez les connexions échouées par nom d'utilisateur (collections.Counter) — quel compte est le plus touché ?",
        'es': 'Cuenta los inicios de sesión fallidos por nombre de usuario (collections.Counter): ¿qué cuenta recibe más ataques?',
    },
    'Port scanner found: {0} probed closed ports across the window.': {
        'fr': 'Scanner de ports trouvé : {0} a sondé des ports fermés pendant la fenêtre.',
        'es': 'Escáner de puertos encontrado: {0} sondeó puertos cerrados durante la ventana.',
    },
    "{0} is not the scanner — grep 'closed port' in loganalysis/auth.log.": {
        'fr': "{0} n'est pas le scanner — grep 'closed port' dans loganalysis/auth.log.",
        'es': "{0} no es el escáner: haz grep de 'closed port' en loganalysis/auth.log.",
    },
    "Find the source of the 'closed port' probes (the port scan).": {
        'fr': "Trouvez la source des sondes 'closed port' (le scan de ports).",
        'es': "Encuentra la fuente de los sondeos 'closed port' (el escaneo de puertos).",
    },
    'Incident report written to {0}.': {
        'fr': "Rapport d'incident écrit dans {0}.",
        'es': 'Informe del incidente escrito en {0}.',
    },
    'Write your findings to {0} in your workdir — include the failed-login count and the attacker IPs.': {
        'fr': "Écrivez vos constats dans {0} dans votre répertoire de travail — incluez le compte de connexions échouées et les IP de l'attaquant.",
        'es': 'Escribe tus hallazgos en {0} en tu directorio de trabajo: incluye el conteo de inicios de sesión fallidos y las IP del atacante.',
    },
    'Injection confirmed: the payload returned all {0} users, including password hashes.': {
        'fr': 'Injection confirmée : la charge a retourné les {0} utilisateurs, y compris les hash de mots de passe.',
        'es': 'Inyección confirmada: la carga devolvió los {0} usuarios, incluidos los hashes de contraseñas.',
    },
    "That returned {0} row(s) — a full bypass returns all {1} users. Try: ' OR '1'='1": {
        'fr': "Cela a retourné {0} ligne(s) — un contournement complet retourne les {1} utilisateurs. Essayez : ' OR '1'='1",
        'es': "Eso devolvió {0} fila(s): un bypass completo devuelve los {1} usuarios. Prueba: ' OR '1'='1",
    },
    "Demonstrate the injection against vuln_app.py login: a payload like ' OR '1'='1 should dump every user row.": {
        'fr': "Démontrez l'injection contre la connexion vuln_app.py : une charge comme ' OR '1'='1 devrait vider chaque ligne utilisateur.",
        'es': "Demuestra la inyección contra el inicio de sesión de vuln_app.py: una carga como ' OR '1'='1 debería volcar cada fila de usuario.",
    },
    'Found it: get_user() builds the SELECT with an f-string.': {
        'fr': 'Trouvé : get_user() construit le SELECT avec une f-string.',
        'es': 'Encontrado: get_user() construye el SELECT con una f-string.',
    },
    'Locate the vulnerable SELECT: which function in vuln_app.py interpolates user input into the query with an f-string?': {
        'fr': "Localisez le SELECT vulnérable : quelle fonction dans vuln_app.py interpole l'entrée utilisateur dans la requête avec une f-string ?",
        'es': 'Localiza el SELECT vulnerable: ¿qué función en vuln_app.py interpola la entrada del usuario en la consulta con una f-string?',
    },
    'Second sink found: add_note() interpolates into the INSERT too.': {
        'fr': "Second puits trouvé : add_note() interpole aussi dans l'INSERT.",
        'es': 'Segundo sumidero encontrado: add_note() también interpola en el INSERT.',
    },
    'The login is not the only sink — find the other function in vuln_app.py that f-strings user input into SQL (the INSERT).': {
        'fr': "La connexion n'est pas le seul puits — trouvez l'autre fonction dans vuln_app.py qui met l'entrée utilisateur en f-string dans du SQL (l'INSERT).",
        'es': 'El inicio de sesión no es el único sumidero: encuentra la otra función en vuln_app.py que mete la entrada del usuario con f-string en SQL (el INSERT).',
    },
    'fixed_app.py uses parameterized queries (? placeholders) — no more f-string SQL.': {
        'fr': 'fixed_app.py utilise des requêtes paramétrées (placeholders ?) — plus de SQL en f-string.',
        'es': 'fixed_app.py usa consultas parametrizadas (placeholders ?): ya no hay SQL con f-string.',
    },
    "Rewrite both queries with parameterized placeholders (cursor.execute('... WHERE username = ?', (username,))) in fixed_app.py.": {
        'fr': "Réécrivez les deux requêtes avec des placeholders paramétrés (cursor.execute('... WHERE username = ?', (username,))) dans fixed_app.py.",
        'es': "Reescribe ambas consultas con placeholders parametrizados (cursor.execute('... WHERE username = ?', (username,))) en fixed_app.py.",
    },
    'Retest clean: the injection returns nothing and the legit login still works.': {
        'fr': "Retest propre : l'injection ne retourne rien et la connexion légitime fonctionne encore.",
        'es': 'Nueva prueba limpia: la inyección no devuelve nada y el inicio de sesión legítimo sigue funcionando.',
    },
    'the injection still returns rows (it must return none)': {
        'fr': "l'injection retourne encore des lignes (elle ne doit en retourner aucune)",
        'es': 'la inyección sigue devolviendo filas (no debe devolver ninguna)',
    },
    "the legit 'admin' login broke (it must still return exactly 1 row)": {
        'fr': "la connexion légitime 'admin' est cassée (elle doit encore retourner exactement 1 ligne)",
        'es': "el inicio de sesión legítimo 'admin' se rompió (debe seguir devolviendo exactamente 1 fila)",
    },
    'Retest fixed_app.py: {0}.': {
        'fr': 'Retestez fixed_app.py : {0}.',
        'es': 'Vuelve a probar fixed_app.py: {0}.',
    },
    'Scan complete: {0} findings against the custom rules.': {
        'fr': 'Scan terminé : {0} constats contre les règles personnalisées.',
        'es': 'Escaneo completo: {0} hallazgos contra las reglas personalizadas.',
    },
    'Only {0} finding(s) — the custom rules should fire at least {1}. Run: semgrep --config .semgrep/rules.yml vuln/': {
        'fr': 'Seulement {0} constat(s) — les règles personnalisées devraient se déclencher au moins {1}. Lancez : semgrep --config .semgrep/rules.yml vuln/',
        'es': 'Solo {0} hallazgo(s): las reglas personalizadas deberían activarse al menos {1}. Ejecuta: semgrep --config .semgrep/rules.yml vuln/',
    },
    'Run semgrep with the custom rules: semgrep --config .semgrep/rules.yml vuln/': {
        'fr': 'Lancez semgrep avec les règles personnalisées : semgrep --config .semgrep/rules.yml vuln/',
        'es': 'Ejecuta semgrep con las reglas personalizadas: semgrep --config .semgrep/rules.yml vuln/',
    },
    'Triage correct: hardcoded-secret and subprocess-shell-true are ERROR; weak-md5 and unsafe-yaml-load are WARNING.': {
        'fr': 'Triage correct : hardcoded-secret et subprocess-shell-true sont ERROR ; weak-md5 et unsafe-yaml-load sont WARNING.',
        'es': 'Clasificación correcta: hardcoded-secret y subprocess-shell-true son ERROR; weak-md5 y unsafe-yaml-load son WARNING.',
    },
    'Triage by severity: which two rule ids are ERROR in .semgrep/rules.yml (fix now) and which two are WARNING (fix soon)?': {
        'fr': 'Triez par sévérité : quels deux ids de règles sont ERROR dans .semgrep/rules.yml (corriger maintenant) et quels deux sont WARNING (corriger bientôt) ?',
        'es': 'Clasifica por severidad: ¿qué dos ids de regla son ERROR en .semgrep/rules.yml (corregir ahora) y cuáles dos son WARNING (corregir pronto)?',
    },
    'Hardcoded secrets are gone — loaded from the environment instead.': {
        'fr': "Les secrets en dur ont disparu — chargés depuis l'environnement à la place.",
        'es': 'Los secretos incrustados desaparecieron: ahora se cargan desde el entorno.',
    },
    'Remove the hardcoded API key and DB password: read them from os.environ instead of string literals.': {
        'fr': 'Retirez la clé API et le mot de passe DB en dur : lisez-les depuis os.environ au lieu de littéraux de chaînes.',
        'es': 'Elimina la clave API y la contraseña de BD incrustadas: léelas desde os.environ en lugar de literales de cadena.',
    },
    'shell=True is gone — subprocess now takes an argv list with shell=False.': {
        'fr': 'shell=True a disparu — subprocess prend désormais une liste argv avec shell=False.',
        'es': 'shell=True desapareció: subprocess ahora toma una lista argv con shell=False.',
    },
    "Kill shell=True in both files: pass a list of args (subprocess.run(['tar', '-czf', ...], shell=False)).": {
        'fr': "Éliminez shell=True dans les deux fichiers : passez une liste d'arguments (subprocess.run(['tar', '-czf', ...], shell=False)).",
        'es': "Elimina shell=True en ambos archivos: pasa una lista de argumentos (subprocess.run(['tar', '-czf', ...], shell=False)).",
    },
    'Re-run is clean: 0 findings against the custom rules.': {
        'fr': 'La relance est propre : 0 constat contre les règles personnalisées.',
        'es': 'La nueva ejecución está limpia: 0 hallazgos contra las reglas personalizadas.',
    },
    '{0} finding(s) still fire — fix them all, then re-run semgrep.': {
        'fr': '{0} constat(s) se déclenchent encore — corrigez-les tous, puis relancez semgrep.',
        'es': '{0} hallazgo(s) siguen activándose: corrígelos todos y luego vuelve a ejecutar semgrep.',
    },
    'Re-run the scan after your fixes: semgrep --config .semgrep/rules.yml vuln/ (expect 0).': {
        'fr': 'Relancez le scan après vos corrections : semgrep --config .semgrep/rules.yml vuln/ (attendez 0).',
        'es': 'Vuelve a ejecutar el escaneo tras tus correcciones: semgrep --config .semgrep/rules.yml vuln/ (espera 0).',
    },
    # ---- validators_sectools.py ----
    'You opened the capture and listed its packets.': {
        'fr': 'Vous avez ouvert la capture et listé ses paquets.',
        'es': 'Abriste la captura y listaste sus paquetes.',
    },
    'Open the capture first: tshark -r capture.pcap (try -q -z io,phs for a summary).': {
        'fr': "Ouvrez d'abord la capture : tshark -r capture.pcap (essayez -q -z io,phs pour un résumé).",
        'es': 'Abre primero la captura: tshark -r capture.pcap (prueba -q -z io,phs para un resumen).',
    },
    'You identified the protocols in the capture (ARP, DNS, TCP, HTTP, TLS, ICMP).': {
        'fr': 'Vous avez identifié les protocoles dans la capture (ARP, DNS, TCP, HTTP, TLS, ICMP).',
        'es': 'Identificaste los protocolos en la captura (ARP, DNS, TCP, HTTP, TLS, ICMP).',
    },
    'Which protocols appear? tshark -r capture.pcap -q -z io,phs — expect ARP, DNS, TCP, HTTP, TLS and ICMP.': {
        'fr': 'Quels protocoles apparaissent ? tshark -r capture.pcap -q -z io,phs — attendez ARP, DNS, TCP, HTTP, TLS et ICMP.',
        'es': '¿Qué protocolos aparecen? tshark -r capture.pcap -q -z io,phs — espera ARP, DNS, TCP, HTTP, TLS e ICMP.',
    },
    'You followed the HTTP login TCP stream end to end.': {
        'fr': 'Vous avez suivi le flux TCP de connexion HTTP de bout en bout.',
        'es': 'Seguiste el flujo TCP de inicio de sesión HTTP de extremo a extremo.',
    },
    'Reassemble the conversation: tshark -r capture.pcap -q -z follow,tcp,ascii,0 — watch the login play out.': {
        'fr': 'Réassemblez la conversation : tshark -r capture.pcap -q -z follow,tcp,ascii,0 — regardez la connexion se dérouler.',
        'es': 'Reensambla la conversación: tshark -r capture.pcap -q -z follow,tcp,ascii,0 — observa cómo se desarrolla el inicio de sesión.',
    },
    'You found the cleartext credentials (login POST and the Basic auth header).': {
        'fr': "Vous avez trouvé les identifiants en clair (POST de connexion et l'en-tête d'authentification Basic).",
        'es': 'Encontraste las credenciales en texto claro (POST de inicio de sesión y la cabecera de autenticación Basic).',
    },
    'Something is sent in the clear: follow the login stream or filter http and look at the POST body and Authorization header.': {
        'fr': "Quelque chose est envoyé en clair : suivez le flux de connexion ou filtrez http et regardez le corps du POST et l'en-tête Authorization.",
        'es': 'Algo se envía en claro: sigue el flujo de inicio de sesión o filtra http y mira el cuerpo del POST y la cabecera Authorization.',
    },
    'You spotted the DNS-TXT exfiltration to exfil.evil-dns.net.': {
        'fr': "Vous avez repéré l'exfiltration DNS-TXT vers exfil.evil-dns.net.",
        'es': 'Detectaste la exfiltración DNS-TXT hacia exfil.evil-dns.net.',
    },
    'Filter the DNS traffic (tshark -Y dns) — one odd domain gets many TXT queries with encoded-looking subdomains.': {
        'fr': "Filtrez le trafic DNS (tshark -Y dns) — un domaine étrange reçoit beaucoup de requêtes TXT avec des sous-domaines d'allure encodée.",
        'es': 'Filtra el tráfico DNS (tshark -Y dns): un dominio extraño recibe muchas consultas TXT con subdominios de aspecto codificado.',
    },
    'You wrote up the findings: protocols, credentials, and the exfil channel.': {
        'fr': "Vous avez rédigé les constats : protocoles, identifiants et le canal d'exfiltration.",
        'es': 'Redactaste los hallazgos: protocolos, credenciales y el canal de exfiltración.',
    },
    'Summarise in findings.txt: the protocol mix, where the cleartext credentials were, and how the exfiltration worked.': {
        'fr': "Résumez dans findings.txt : le mélange de protocoles, où étaient les identifiants en clair, et comment l'exfiltration fonctionnait.",
        'es': 'Resume en findings.txt: la mezcla de protocolos, dónde estaban las credenciales en claro y cómo funcionaba la exfiltración.',
    },
    'You enumerated the application (routes, search box, guestbook).': {
        'fr': "Vous avez énuméré l'application (routes, boîte de recherche, livre d'or).",
        'es': 'Enumeraste la aplicación (rutas, caja de búsqueda, libro de visitas).',
    },
    'Map the app first: curl http://target.lab:5000/ and follow the links to /search and /comment.': {
        'fr': "Cartographiez d'abord l'application : curl http://target.lab:5000/ et suivez les liens vers /search et /comment.",
        'es': 'Mapea primero la aplicación: curl http://target.lab:5000/ y sigue los enlaces a /search y /comment.',
    },
    'You proved the search box is injectable.': {
        'fr': 'Vous avez prouvé que la boîte de recherche est injectable.',
        'es': 'Demostraste que la caja de búsqueda es inyectable.',
    },
    "Break out of the query: try q=' OR '1'='1 — if every user comes back, it is injectable.": {
        'fr': "Sortez de la requête : essayez q=' OR '1'='1 — si chaque utilisateur revient, elle est injectable.",
        'es': "Sal de la consulta: prueba q=' OR '1'='1 — si vuelve cada usuario, es inyectable.",
    },
    'You extracted data with UNION-based SQL injection (schema and rows).': {
        'fr': 'Vous avez extrait des données avec une injection SQL basée sur UNION (schéma et lignes).',
        'es': 'Extrajiste datos con inyección SQL basada en UNION (esquema y filas).',
    },
    "Match the 4 columns and UNION in: q=' UNION SELECT 1,sql,2,3 FROM sqlite_master--  then pull the users table.": {
        'fr': "Faites correspondre les 4 colonnes et UNION dans : q=' UNION SELECT 1,sql,2,3 FROM sqlite_master--  puis tirez la table users.",
        'es': "Haz coincidir las 4 columnas y UNION en: q=' UNION SELECT 1,sql,2,3 FROM sqlite_master--  luego extrae la tabla users.",
    },
    'You demonstrated reflected XSS in the guestbook.': {
        'fr': "Vous avez démontré un XSS réfléchi dans le livre d'or.",
        'es': 'Demostraste XSS reflejado en el libro de visitas.',
    },
    'The name/msg parameters are echoed raw: /comment?name=<script>alert(1)</script> — confirm your payload reflects unescaped.': {
        'fr': 'Les paramètres name/msg sont renvoyés bruts : /comment?name=<script>alert(1)</script> — confirmez que votre charge se reflète sans échappement.',
        'es': 'Los parámetros name/msg se devuelven en bruto: /comment?name=<script>alert(1)</script> — confirma que tu carga se refleja sin escapar.',
    },
    'You proposed the fixes: parameterized queries and output encoding.': {
        'fr': 'Vous avez proposé les corrections : requêtes paramétrées et encodage de sortie.',
        'es': 'Propusiste las correcciones: consultas parametrizadas y codificación de salida.',
    },
    'Write FIX.md: replace the f-string SQL with a ? placeholder (parameterized query) and HTML-escape name/msg on reflection.': {
        'fr': 'Écrivez FIX.md : remplacez le SQL en f-string par un placeholder ? (requête paramétrée) et échappez name/msg en HTML à la réflexion.',
        'es': 'Escribe FIX.md: reemplaza el SQL con f-string por un placeholder ? (consulta parametrizada) y escapa name/msg en HTML al reflejarse.',
    },
    'You verified the test app is loopback-only (defense in depth).': {
        'fr': "Vous avez vérifié que l'application de test est réservée au loopback (défense en profondeur).",
        'es': 'Verificaste que la aplicación de prueba es solo loopback (defensa en profundidad).',
    },
    'Check what the app binds: ss -tlnp | grep 5000 — it must be 127.0.0.1, never 0.0.0.0.': {
        'fr': "Vérifiez ce que l'application lie : ss -tlnp | grep 5000 — ce doit être 127.0.0.1, jamais 0.0.0.0.",
        'es': 'Comprueba a qué se enlaza la aplicación: ss -tlnp | grep 5000 — debe ser 127.0.0.1, nunca 0.0.0.0.',
    },
    'You ran gitleaks detect over the repo and got findings.': {
        'fr': 'Vous avez lancé gitleaks detect sur le dépôt et obtenu des constats.',
        'es': 'Ejecutaste gitleaks detect sobre el repositorio y obtuviste hallazgos.',
    },
    'Scan it: cd ~/leaky-repo && gitleaks detect --no-git -v (then try the git-aware default too).': {
        'fr': 'Scannez-le : cd ~/leaky-repo && gitleaks detect --no-git -v (puis essayez aussi le mode git par défaut).',
        'es': 'Escanéalo: cd ~/leaky-repo && gitleaks detect --no-git -v (luego prueba también el modo git por defecto).',
    },
    'You identified the leaked secret types (AWS keys, Stripe key, Slack token, GitHub PAT, RSA private key).': {
        'fr': 'Vous avez identifié les types de secrets fuités (clés AWS, clé Stripe, jeton Slack, PAT GitHub, clé privée RSA).',
        'es': 'Identificaste los tipos de secretos filtrados (claves AWS, clave Stripe, token Slack, PAT de GitHub, clave privada RSA).',
    },
    'Triage the report: which rules fired? Map each finding to its secret type.': {
        'fr': 'Triez le rapport : quelles règles se sont déclenchées ? Associez chaque constat à son type de secret.',
        'es': 'Clasifica el informe: ¿qué reglas se activaron? Asocia cada hallazgo a su tipo de secreto.',
    },
    'You found secrets lingering in git history (the deleted .env).': {
        'fr': "Vous avez trouvé des secrets persistants dans l'historique git (le .env supprimé).",
        'es': 'Encontraste secretos que persisten en el historial git (el .env eliminado).',
    },
    'Deleting a file does not purge history: gitleaks detect (git mode) still flags the AWS keys from the first commit.': {
        'fr': "Supprimer un fichier ne purge pas l'historique : gitleaks detect (mode git) signale encore les clés AWS du premier commit.",
        'es': 'Eliminar un archivo no purga el historial: gitleaks detect (modo git) sigue marcando las claves AWS del primer commit.',
    },
    'You remediated: purged the secrets from history and noted the rotation rule.': {
        'fr': "Vous avez remédié : purgé les secrets de l'historique et noté la règle de rotation.",
        'es': 'Remediaste: purgaste los secretos del historial y anotaste la regla de rotación.',
    },
    'Rewrite history (git filter-repo / BFG) to drop the secrets, then document that committed secrets must be ROTATED, not just deleted.': {
        'fr': "Réécrivez l'historique (git filter-repo / BFG) pour retirer les secrets, puis documentez que les secrets commités doivent être RENOUVELÉS, pas seulement supprimés.",
        'es': 'Reescribe el historial (git filter-repo / BFG) para retirar los secretos, luego documenta que los secretos commiteados deben ROTARSE, no solo eliminarse.',
    },
    'You installed a gitleaks pre-commit hook to stop the next leak.': {
        'fr': 'Vous avez installé un hook pre-commit gitleaks pour arrêter la prochaine fuite.',
        'es': 'Instalaste un hook pre-commit de gitleaks para detener la próxima filtración.',
    },
    'Add .git/hooks/pre-commit running gitleaks protect --staged -v, make it executable, and prove it blocks a test secret.': {
        'fr': "Ajoutez .git/hooks/pre-commit lançant gitleaks protect --staged -v, rendez-le exécutable, et prouvez qu'il bloque un secret de test.",
        'es': 'Añade .git/hooks/pre-commit que ejecute gitleaks protect --staged -v, hazlo ejecutable y demuestra que bloquea un secreto de prueba.',
    },
    # ---- <extra> ----
    'Unknown objective.': {
        'fr': 'Objectif inconnu.',
        'es': 'Objetivo desconocido.',
    },
    'No validator configured.': {
        'fr': 'Aucun validateur configuré.',
        'es': 'Ningún validador configurado.',
    },
    'The lab session is no longer available.': {
        'fr': "La session de labo n'est plus disponible.",
        'es': 'La sesión del laboratorio ya no está disponible.',
    },
    'Could not evaluate this objective.': {
        'fr': "Impossible d'évaluer cet objectif.",
        'es': 'No se pudo evaluar este objetivo.',
    },
    'CIDR notation': {
        'fr': 'Notation CIDR',
        'es': 'Notación CIDR',
    },
    'Network and broadcast addresses': {
        'fr': 'Adresses réseau et de diffusion',
        'es': 'Direcciones de red y de difusión',
    },
    'Usable host range': {
        'fr': "Plage d'hôtes utilisables",
        'es': 'Rango de hosts utilizables',
    },
    'Usable host count': {
        'fr': "Nombre d'hôtes utilisables",
        'es': 'Cantidad de hosts utilizables',
    },
    'VLSM allocation': {
        'fr': 'Allocation VLSM',
        'es': 'Asignación VLSM',
    },
    'Route summarization': {
        'fr': 'Résumé de routes',
        'es': 'Resumen de rutas',
    },
    'IPv6 subnetting': {
        'fr': 'Sous-réseaux IPv6',
        'es': 'Subredes IPv6',
    },
    'Full subnet analysis': {
        'fr': 'Analyse complète de sous-réseau',
        'es': 'Análisis completo de subred',
    },
    # ---- validators_devops.py ----
    ' ({0} findings triaged)': {
        'fr': ' ({0} constats triés)',
        'es': ' ({0} hallazgos clasificados)',
    },
}
