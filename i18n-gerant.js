// ============================================================
// i18n-gerant.js — textes du parcours « Essai gratuit gérant »
// À placer à côté de i18n.js. Les clés commencent par « essai »
// pour ne jamais entrer en collision avec les clés existantes.
// ============================================================

const GERANT = {
    FR: {
        menuLigne8: "8️⃣ 🎁 Vous êtes gérant ? QR code, commandes et réservations sur votre WhatsApp : essai gratuit",

        essaiAccueil:
            "🎁 *Salsabil Food pour les restaurateurs*\n\n" +
            "Vos clients scannent le QR code de leur table, commandent, et vous recevez tout directement sur *votre propre WhatsApp*.\n\n" +
            "✅ Installation gratuite\n" +
            "✅ Essai gratuit, sans carte bancaire\n" +
            "✅ Aucun matériel à acheter\n" +
            "✅ Commande à table, réservation et paiement en option\n\n" +
            "1️⃣ 🚀 Démarrer mon essai gratuit\n" +
            "2️⃣ 📲 Comment ça marche ?\n" +
            "3️⃣ 💶 Tarifs\n" +
            "4️⃣ 💬 Parler à un conseiller\n" +
            "0️⃣ ↩️ Retour à l'accueil",

        essaiComment:
            "📲 *Comment ça marche ?*\n\n" +
            "1. Vous me donnez le nom, le numéro WhatsApp et le menu de votre restaurant.\n" +
            "2. Je génère un QR code par table, prêt à imprimer.\n" +
            "3. Vos clients scannent, choisissent leurs plats et valident.\n" +
            "4. La commande arrive sur votre WhatsApp : table, articles, total.\n\n" +
            "Tapez *0* pour revenir.",

        essaiTarifs:
            "💶 *Tarifs*\n\n" +
            "🎁 Installation gratuite\n" +
            "🎁 Essai gratuit, sans carte bancaire\n\n" +
            "Les conditions après l'essai vous sont précisées avant toute souscription.\n\n" +
            "Tapez *0* pour revenir.",

        essaiConseiller: "💬 Merci ! Un conseiller vous répond très vite sur ce numéro.\nTapez *menu* pour revenir à l'accueil.",

        essaiNom:
            "🎁 *Super, créons votre essai gratuit !*\nCela prend 3 minutes, sans carte bancaire.\n\n" +
            "1/6 · Quel est le *nom de votre restaurant* ?",
        essaiTel:
            "Merci ! 👍\n2/6 · Sur quel *numéro WhatsApp* voulez-vous recevoir les commandes ?\n_Exemple : +33 6 12 34 56 78_",
        essaiVille: "3/6 · Dans quelle *ville* se trouve votre restaurant ?",
        essaiMenu:
            "4/6 · Envoyez-moi votre *menu* :\n📸 une photo, 📄 un PDF, ou ✍️ le texte\n\n" +
            "Pour le texte, une ligne par plat :\n_Boissons:_\n_Coca - 2,50_\n_Burger Maison - 9,50_",
        essaiMenuRecu: "Menu bien reçu 📎 Nous le saisissons pour vous sous 24 h, vous pouvez déjà continuer.",
        essaiMenuTexte: (n) => `Menu enregistré : ${n} article(s) reconnu(s) ✅`,
        essaiMenuTexteBrut: "Menu noté ✍️ Nous l'organisons pour vous sous 24 h, vous pouvez déjà continuer.",
        essaiTables: "5/6 · Combien de *tables* avez-vous ?\n_Je crée un QR code par table._",
        essaiOptions:
            "6/6 · Que souhaitez-vous activer ?\n" +
            "1️⃣ 🍔 Commande à table\n2️⃣ 📅 Réservations\n3️⃣ 💳 Paiement en ligne\n4️⃣ ✅ Tout activer\n" +
            "_Exemple : 1 et 2_",
        essaiTermine: (nom, numero, lienTest, dateFin) =>
            `🎉 *Votre essai gratuit est prêt, ${nom} !*\n\n` +
            `📲 Testez comme un client : ${lienTest}\n` +
            `🖨️ Vos QR codes (PDF imprimable) arrivent dans le message suivant.\n\n` +
            `Les commandes arriveront sur *${numero}*.\n` +
            `⏳ Essai gratuit jusqu'au ${dateFin}.\n\n` +
            `Tapez *menu* pour revenir à l'accueil.`,
        essaiQrLegende: (nom) => `QR codes de ${nom}`,
        essaiTelInvalide: "Numéro non reconnu 🤔 Merci de l'écrire avec l'indicatif, par exemple +33 6 12 34 56 78.",
        essaiTablesInvalide: "Merci d'indiquer un nombre de tables entre 1 et 200.",
        essaiOptionsInvalide: "Je n'ai pas compris. Répondez avec des chiffres de la liste (exemple : 1 et 2) ou tapez *menu*.",
        essaiInvalide: "Je n'ai pas compris. Répondez avec un chiffre de la liste ou tapez *menu*."
    },

    EN: {
        menuLigne8: "8️⃣ 🎁 Own a restaurant? QR code, orders and bookings on your WhatsApp: free trial",

        essaiAccueil:
            "🎁 *Salsabil Food for restaurant owners*\n\n" +
            "Your customers scan the QR code on their table, order, and you receive everything directly on *your own WhatsApp*.\n\n" +
            "✅ Free setup\n" +
            "✅ Free trial, no credit card\n" +
            "✅ No equipment to buy\n" +
            "✅ Table ordering, with optional bookings and payment\n\n" +
            "1️⃣ 🚀 Start my free trial\n" +
            "2️⃣ 📲 How does it work?\n" +
            "3️⃣ 💶 Pricing\n" +
            "4️⃣ 💬 Talk to an advisor\n" +
            "0️⃣ ↩️ Back to main menu",

        essaiComment:
            "📲 *How does it work?*\n\n" +
            "1. You give me your restaurant's name, WhatsApp number and menu.\n" +
            "2. I generate one QR code per table, ready to print.\n" +
            "3. Your customers scan, pick their dishes and confirm.\n" +
            "4. The order arrives on your WhatsApp: table, items, total.\n\n" +
            "Type *0* to go back.",

        essaiTarifs:
            "💶 *Pricing*\n\n" +
            "🎁 Free setup\n" +
            "🎁 Free trial, no credit card\n\n" +
            "Terms after the trial are provided before any subscription.\n\n" +
            "Type *0* to go back.",

        essaiConseiller: "💬 Thank you! An advisor will reply to you very soon on this number.\nType *menu* to go back to the main menu.",

        essaiNom:
            "🎁 *Great, let's create your free trial!*\nIt takes 3 minutes, no credit card needed.\n\n" +
            "1/6 · What is the *name of your restaurant*?",
        essaiTel:
            "Thanks! 👍\n2/6 · Which *WhatsApp number* should receive the orders?\n_Example: +33 6 12 34 56 78_",
        essaiVille: "3/6 · Which *city* is your restaurant in?",
        essaiMenu:
            "4/6 · Send me your *menu*:\n📸 a photo, 📄 a PDF, or ✍️ the text\n\n" +
            "For text, one line per dish:\n_Drinks:_\n_Coke - 2.50_\n_House Burger - 9.50_",
        essaiMenuRecu: "Menu received 📎 We will enter it for you within 24 h, you can already continue.",
        essaiMenuTexte: (n) => `Menu saved: ${n} item(s) recognized ✅`,
        essaiMenuTexteBrut: "Menu noted ✍️ We will organize it for you within 24 h, you can already continue.",
        essaiTables: "5/6 · How many *tables* do you have?\n_I create one QR code per table._",
        essaiOptions:
            "6/6 · What would you like to enable?\n" +
            "1️⃣ 🍔 Table ordering\n2️⃣ 📅 Bookings\n3️⃣ 💳 Online payment\n4️⃣ ✅ Enable everything\n" +
            "_Example: 1 and 2_",
        essaiTermine: (nom, numero, lienTest, dateFin) =>
            `🎉 *Your free trial is ready, ${nom}!*\n\n` +
            `📲 Try it like a customer: ${lienTest}\n` +
            `🖨️ Your QR codes (printable PDF) are coming in the next message.\n\n` +
            `Orders will arrive on *${numero}*.\n` +
            `⏳ Free trial until ${dateFin}.\n\n` +
            `Type *menu* to go back to the main menu.`,
        essaiQrLegende: (nom) => `QR codes for ${nom}`,
        essaiTelInvalide: "Number not recognized 🤔 Please include the country code, for example +33 6 12 34 56 78.",
        essaiTablesInvalide: "Please enter a number of tables between 1 and 200.",
        essaiOptionsInvalide: "I didn't understand. Reply with numbers from the list (example: 1 and 2) or type *menu*.",
        essaiInvalide: "I didn't understand. Reply with a number from the list or type *menu*."
    },

    AR: {
        menuLigne8: "8️⃣ 🎁 هل تدير مطعماً؟ رمز QR وطلبات وحجوزات على واتساب الخاص بك: تجربة مجانية",

        essaiAccueil:
            "🎁 *سلسبيل فود لأصحاب المطاعم*\n\n" +
            "يمسح زبائنك رمز QR الموجود على طاولتهم ويطلبون، وتصلك كل الطلبات مباشرة على *واتساب الخاص بك*.\n\n" +
            "✅ التثبيت مجاني\n" +
            "✅ تجربة مجانية بدون بطاقة بنكية\n" +
            "✅ لا حاجة لشراء أي جهاز\n" +
            "✅ الطلب من الطاولة، والحجز والدفع اختياريان\n\n" +
            "1️⃣ 🚀 ابدأ تجربتي المجانية\n" +
            "2️⃣ 📲 كيف يعمل؟\n" +
            "3️⃣ 💶 الأسعار\n" +
            "4️⃣ 💬 التحدث إلى مستشار\n" +
            "0️⃣ ↩️ العودة إلى القائمة الرئيسية",

        essaiComment:
            "📲 *كيف يعمل؟*\n\n" +
            "1. تعطيني اسم مطعمك ورقم واتساب والقائمة.\n" +
            "2. أنشئ رمز QR لكل طاولة، جاهزاً للطباعة.\n" +
            "3. يمسح زبائنك الرمز، يختارون أطباقهم ويؤكدون.\n" +
            "4. يصلك الطلب على واتساب: الطاولة، الأطباق، المجموع.\n\n" +
            "اكتب *0* للرجوع.",

        essaiTarifs:
            "💶 *الأسعار*\n\n" +
            "🎁 التثبيت مجاني\n" +
            "🎁 تجربة مجانية بدون بطاقة بنكية\n\n" +
            "تُوضَّح لك الشروط بعد التجربة قبل أي اشتراك.\n\n" +
            "اكتب *0* للرجوع.",

        essaiConseiller: "💬 شكراً لك! سيرد عليك مستشار قريباً جداً على هذا الرقم.\nاكتب *menu* للعودة إلى القائمة الرئيسية.",

        essaiNom:
            "🎁 *رائع، لننشئ تجربتك المجانية!*\nتستغرق 3 دقائق، بدون بطاقة بنكية.\n\n" +
            "1/6 · ما هو *اسم مطعمك*؟",
        essaiTel:
            "شكراً! 👍\n2/6 · على أي *رقم واتساب* تريد استقبال الطلبات؟\n_مثال: +33 6 12 34 56 78_",
        essaiVille: "3/6 · في أي *مدينة* يقع مطعمك؟",
        essaiMenu:
            "4/6 · أرسل لي *قائمة الطعام*:\n📸 صورة، 📄 ملف PDF، أو ✍️ نص\n\n" +
            "بالنسبة للنص، سطر لكل طبق:\n_المشروبات:_\n_كوكا - 2,50_\n_برغر المنزل - 9,50_",
        essaiMenuRecu: "تم استلام القائمة 📎 سندخلها لك خلال 24 ساعة، يمكنك المتابعة الآن.",
        essaiMenuTexte: (n) => `تم حفظ القائمة: تم التعرف على ${n} عنصر ✅`,
        essaiMenuTexteBrut: "تم تسجيل القائمة ✍️ سننظمها لك خلال 24 ساعة، يمكنك المتابعة الآن.",
        essaiTables: "5/6 · كم عدد *الطاولات* لديك؟\n_أنشئ رمز QR لكل طاولة._",
        essaiOptions:
            "6/6 · ماذا تريد أن تفعّل؟\n" +
            "1️⃣ 🍔 الطلب من الطاولة\n2️⃣ 📅 الحجوزات\n3️⃣ 💳 الدفع عبر الإنترنت\n4️⃣ ✅ تفعيل كل شيء\n" +
            "_مثال: 1 و 2_",
        essaiTermine: (nom, numero, lienTest, dateFin) =>
            `🎉 *تجربتك المجانية جاهزة، ${nom}!*\n\n` +
            `📲 جرّبها كأنك زبون: ${lienTest}\n` +
            `🖨️ رموز QR الخاصة بك (ملف PDF للطباعة) في الرسالة التالية.\n\n` +
            `ستصل الطلبات على *${numero}*.\n` +
            `⏳ تجربة مجانية حتى ${dateFin}.\n\n` +
            `اكتب *menu* للعودة إلى القائمة الرئيسية.`,
        essaiQrLegende: (nom) => `رموز QR لمطعم ${nom}`,
        essaiTelInvalide: "الرقم غير معروف 🤔 يرجى كتابته مع رمز الدولة، مثال: +33 6 12 34 56 78.",
        essaiTablesInvalide: "يرجى إدخال عدد طاولات بين 1 و 200.",
        essaiOptionsInvalide: "لم أفهم. أجب بأرقام من القائمة (مثال: 1 و 2) أو اكتب *menu*.",
        essaiInvalide: "لم أفهم. أجب برقم من القائمة أو اكتب *menu*."
    },

    ES: {
        menuLigne8: "8️⃣ 🎁 ¿Tienes un restaurante? Código QR, pedidos y reservas en tu WhatsApp: prueba gratis",

        essaiAccueil:
            "🎁 *Salsabil Food para restauradores*\n\n" +
            "Tus clientes escanean el código QR de su mesa, piden, y tú recibes todo directamente en *tu propio WhatsApp*.\n\n" +
            "✅ Instalación gratuita\n" +
            "✅ Prueba gratuita, sin tarjeta bancaria\n" +
            "✅ Sin equipos que comprar\n" +
            "✅ Pedido en mesa, con reservas y pago opcionales\n\n" +
            "1️⃣ 🚀 Empezar mi prueba gratuita\n" +
            "2️⃣ 📲 ¿Cómo funciona?\n" +
            "3️⃣ 💶 Tarifas\n" +
            "4️⃣ 💬 Hablar con un asesor\n" +
            "0️⃣ ↩️ Volver al menú principal",

        essaiComment:
            "📲 *¿Cómo funciona?*\n\n" +
            "1. Me das el nombre, el número de WhatsApp y el menú de tu restaurante.\n" +
            "2. Genero un código QR por mesa, listo para imprimir.\n" +
            "3. Tus clientes escanean, eligen sus platos y confirman.\n" +
            "4. El pedido llega a tu WhatsApp: mesa, artículos, total.\n\n" +
            "Escribe *0* para volver.",

        essaiTarifs:
            "💶 *Tarifas*\n\n" +
            "🎁 Instalación gratuita\n" +
            "🎁 Prueba gratuita, sin tarjeta bancaria\n\n" +
            "Las condiciones tras la prueba se te precisan antes de cualquier suscripción.\n\n" +
            "Escribe *0* para volver.",

        essaiConseiller: "💬 ¡Gracias! Un asesor te responderá muy pronto en este número.\nEscribe *menu* para volver al menú principal.",

        essaiNom:
            "🎁 *¡Genial, creemos tu prueba gratuita!*\nSolo toma 3 minutos, sin tarjeta bancaria.\n\n" +
            "1/6 · ¿Cuál es el *nombre de tu restaurante*?",
        essaiTel:
            "¡Gracias! 👍\n2/6 · ¿En qué *número de WhatsApp* quieres recibir los pedidos?\n_Ejemplo: +34 612 34 56 78_",
        essaiVille: "3/6 · ¿En qué *ciudad* está tu restaurante?",
        essaiMenu:
            "4/6 · Envíame tu *menú*:\n📸 una foto, 📄 un PDF, o ✍️ el texto\n\n" +
            "Para el texto, una línea por plato:\n_Bebidas:_\n_Coca - 2,50_\n_Hamburguesa de la casa - 9,50_",
        essaiMenuRecu: "Menú recibido 📎 Lo introducimos por ti en 24 h, ya puedes continuar.",
        essaiMenuTexte: (n) => `Menú guardado: ${n} artículo(s) reconocido(s) ✅`,
        essaiMenuTexteBrut: "Menú anotado ✍️ Lo organizamos por ti en 24 h, ya puedes continuar.",
        essaiTables: "5/6 · ¿Cuántas *mesas* tienes?\n_Creo un código QR por mesa._",
        essaiOptions:
            "6/6 · ¿Qué quieres activar?\n" +
            "1️⃣ 🍔 Pedido en mesa\n2️⃣ 📅 Reservas\n3️⃣ 💳 Pago en línea\n4️⃣ ✅ Activar todo\n" +
            "_Ejemplo: 1 y 2_",
        essaiTermine: (nom, numero, lienTest, dateFin) =>
            `🎉 *¡Tu prueba gratuita está lista, ${nom}!*\n\n` +
            `📲 Pruébala como un cliente: ${lienTest}\n` +
            `🖨️ Tus códigos QR (PDF imprimible) llegan en el siguiente mensaje.\n\n` +
            `Los pedidos llegarán a *${numero}*.\n` +
            `⏳ Prueba gratuita hasta el ${dateFin}.\n\n` +
            `Escribe *menu* para volver al menú principal.`,
        essaiQrLegende: (nom) => `Códigos QR de ${nom}`,
        essaiTelInvalide: "Número no reconocido 🤔 Escríbelo con el prefijo del país, por ejemplo +34 612 34 56 78.",
        essaiTablesInvalide: "Indica un número de mesas entre 1 y 200.",
        essaiOptionsInvalide: "No entendí. Responde con números de la lista (ejemplo: 1 y 2) o escribe *menu*.",
        essaiInvalide: "No entendí. Responde con un número de la lista o escribe *menu*."
    }
};

// Fusionne ces clés dans TRADUCTIONS (à appeler dans i18n.js, avant module.exports)
function ajouterTraductionsGerant(TRADUCTIONS) {
    for (const code of Object.keys(GERANT)) {
        if (!TRADUCTIONS[code]) continue;
        Object.assign(TRADUCTIONS[code], GERANT[code]);
    }
}

module.exports = { GERANT, ajouterTraductionsGerant };
