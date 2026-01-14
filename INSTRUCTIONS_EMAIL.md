# Instructions pour configurer l'envoi d'emails avec EmailJS

## 📧 Configuration EmailJS pour le formulaire Hackathon

Pour que le formulaire envoie les inscriptions à **rbhimado@gmail.com**, suivez ces étapes :

---

## 🔧 Étape 1 : Créer un compte EmailJS

1. Allez sur [EmailJS.com](https://www.emailjs.com/)
2. Cliquez sur **"Sign Up"** (S'inscrire)
3. Créez un compte gratuit avec votre email `rbhimado@gmail.com`
4. Vérifiez votre email et connectez-vous

---

## 📨 Étape 2 : Configurer un service d'email

1. Une fois connecté, allez dans **"Email Services"**
2. Cliquez sur **"Add New Service"**
3. Choisissez **Gmail** (recommandé pour rbhimado@gmail.com)
4. Connectez votre compte Gmail `rbhimado@gmail.com`
5. Donnez un nom à votre service (ex: "Hackathon_Gmail")
6. Notez le **Service ID** (vous en aurez besoin plus tard)
7. Cliquez sur **"Create Service"**

---

## 📝 Étape 3 : Créer un template d'email

1. Allez dans **"Email Templates"**
2. Cliquez sur **"Create New Template"**
3. Configurez le template comme suit :

### Paramètres du template :

**Template Name:** `hackathon_inscription`

**Subject:** 
```
Nouvelle inscription Hackathon 24H - {{team_name}}
```

**Content (Body):**
```
Nouvelle inscription pour le Hackathon 24H !

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 NOM DE L'ÉQUIPE : {{team_name}}

🎯 SUJET CHOISI : {{subject_choice}}

👥 MEMBRES DE L'ÉQUIPE :
{{members_list}}

💬 MESSAGE / QUESTIONS :
{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📧 Cette inscription a été envoyée automatiquement depuis le site du Hackathon.

```

**Settings:**
- **To Email:** `rbhimado@gmail.com` (ou utilisez `{{to_email}}`)
- **From Name:** `{{from_name}}`
- **From Email:** Votre email EmailJS (ex: votre email de service)
- **Reply To:** `{{from_name}}`

4. Cliquez sur **"Save"**
5. Notez le **Template ID**

---

## 🔑 Étape 4 : Obtenir votre clé publique (Public Key)

1. Allez dans **"Account"** → **"General"**
2. Trouvez votre **Public Key** (User ID)
3. Copiez cette clé

---

## ⚙️ Étape 5 : Mettre à jour le code

Ouvrez le fichier `script.js` et remplacez les valeurs suivantes :

### Ligne 118 (environ) :
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
```
Remplacez `YOUR_PUBLIC_KEY` par votre clé publique copiée à l'étape 4.

### Ligne 179 (environ) :
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```
Remplacez :
- `YOUR_SERVICE_ID` par le Service ID de l'étape 2
- `YOUR_TEMPLATE_ID` par le Template ID de l'étape 3

### Exemple final :
```javascript
// Ligne 118
emailjs.init("xYz123AbC456");

// Ligne 179
emailjs.send('service_hackathon', 'hackathon_inscription', templateParams)
```

---

## ✅ Étape 6 : Tester le formulaire

1. Ouvrez `index.html` dans votre navigateur
2. Remplissez le formulaire d'inscription
3. Cliquez sur **"S'inscrire au Hackathon"**
4. Vérifiez votre boîte mail `rbhimado@gmail.com`
5. Vous devriez recevoir l'email avec toutes les informations !

---

## 🚨 Dépannage

### Le formulaire ne s'envoie pas ?
- Vérifiez la console du navigateur (F12) pour les erreurs
- Assurez-vous d'avoir bien remplacé `YOUR_PUBLIC_KEY`, `YOUR_SERVICE_ID` et `YOUR_TEMPLATE_ID`
- Vérifiez que votre service Gmail est bien connecté dans EmailJS

### Je ne reçois pas les emails ?
- Vérifiez vos spams
- Vérifiez que l'email de destination dans le template est bien `rbhimado@gmail.com`
- Vérifiez les logs dans le dashboard EmailJS

### Limite gratuite dépassée ?
- Le plan gratuit EmailJS permet **200 emails/mois**
- Pour plus, vous devrez passer à un plan payant

---

## 📊 Alternative simple : Formspree (Solution de secours)

Si EmailJS est trop compliqué, vous pouvez utiliser **Formspree** :

1. Allez sur [formspree.io](https://formspree.io)
2. Créez un compte avec `rbhimado@gmail.com`
3. Créez un nouveau formulaire
4. Copiez le endpoint fourni (ex: `https://formspree.io/f/xYourCode`)
5. Dans `index.html`, ligne 200, remplacez :
   ```html
   <form class="registration-form glass" id="hackathon-form" onsubmit="return sendEmail(event);">
   ```
   Par :
   ```html
   <form class="registration-form glass" id="hackathon-form" action="https://formspree.io/f/xYourCode" method="POST">
   ```
6. Supprimez ou commentez le code EmailJS dans `script.js` (lignes 115-218)

---

## 📞 Support

Pour toute question :
- Documentation EmailJS : [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- Forum EmailJS : [https://www.emailjs.com/forum/](https://www.emailjs.com/forum/)

---

**Bonne chance avec votre Hackathon ! 🚀**
