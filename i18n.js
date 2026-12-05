// ============================================================
// i18n.js — Salsabil Tech
// Traductions de l'interface et suggestion de langue d'après
// l'indicatif WhatsApp. Le pays ne détermine jamais définitivement
// la langue : l'utilisateur confirme son choix au premier contact.
// ============================================================

const LANGUES_SUPPORTEES = Object.freeze({
    FR: { code: "fr", nom: "Français", direction: "ltr" },
    EN: { code: "en", nom: "English", direction: "ltr" },
    AR: { code: "ar", nom: "العربية", direction: "rtl" },
    ES: { code: "es", nom: "Español", direction: "ltr" }
});

// MESSAGE_PREMIUM_V2
const MESSAGE_PREMIUM = {
    FR:
        "\n\n━━━━━━━━━━━━━━━━━━\n" +
        "🌟 *Vous gérez un restaurant ?*\n" +
        "Recevez les commandes de vos tables directement sur votre WhatsApp :\n" +
        "• Un QR code par table, aucun matériel à acheter\n" +
        "• Commande à table, réservation et paiement en option\n" +
        "• *Installation et essai gratuits*, sans carte bancaire\n\n" +
        "👉 Tapez *8* pour démarrer.",
    EN:
        "\n\n━━━━━━━━━━━━━━━━━━\n" +
        "🌟 *Do you run a restaurant?*\n" +
        "Receive your tables' orders directly on your WhatsApp:\n" +
        "• One QR code per table, no equipment to buy\n" +
        "• Table ordering, with optional bookings and payment\n" +
        "• *Free setup and free trial*, no credit card\n\n" +
        "👉 Type *8* to get started.",
    AR:
        "\n\n━━━━━━━━━━━━━━━━━━\n" +
        "🌟 *هل تدير مطعماً؟*\n" +
        "استقبل طلبات طاولاتك مباشرة على واتساب الخاص بك:\n" +
        "• رمز QR لكل طاولة، بدون شراء أي جهاز\n" +
        "• الطلب من الطاولة، والحجز والدفع اختياريان\n" +
        "• *التثبيت والتجربة مجانيان*، بدون بطاقة بنكية\n\n" +
        "👉 اكتب *8* للبدء.",
    ES:
        "\n\n━━━━━━━━━━━━━━━━━━\n" +
        "🌟 *¿Tienes un restaurante?*\n" +
        "Recibe los pedidos de tus mesas directamente en tu WhatsApp:\n" +
        "• Un código QR por mesa, sin equipos que comprar\n" +
        "• Pedido en mesa, con reservas y pago opcionales\n" +
        "• *Instalación y prueba gratuitas*, sin tarjeta bancaria\n\n" +
        "👉 Escribe *8* para empezar."
};

const TRADUCTIONS = {
    FR: {
        code: "fr",
        nomLangue: "Français",
        direction: "ltr",

        menuPrincipal:
            "🌍 *Salsabil Tech*\n" +
            "━━━━━━━━━━━━━━━━━━\n\n" +
            "8️⃣ 🎁 *RESTAURATEUR ? Gagnez du temps*\n" +
            "QR commande gratuit 14 jours → tapez *8*\n\n" +
            "📍 *Découvrez les restaurants autour de vous*\n" +
            "_Proximité, cuisines du monde et informations attribuées à leur source._\n\n" +
            "🍴 Choisissez une catégorie :\n\n" +
            "1️⃣ 📍 Tous les restaurants proches\n" +
            "2️⃣ 🍔 Fast-food et street food\n" +
            "3️⃣ 🍕 Pizza et cuisine italienne\n" +
            "4️⃣ 🍣 Sushi et cuisine asiatique\n" +
            "5️⃣ 🌍 Traditionnel et cuisines du monde\n" +
            "6️⃣ 🥙 Snacks et petites faims\n" +
            "7️⃣ 🍲 Couscous et cuisine maghrébine\n" +
            "9️⃣ 📜 Mentions légales et confidentialité\n\n" +
            "━━━━━━━━━━━━━━━━━━\n" +
            "📌 _Répondez avec le numéro correspondant._\n" +
            "🌐 Tapez *lang* pour changer de langue.\n" +
            "🧪 _Version bêta : certaines informations peuvent être incomplètes._",

        allSelect: "*🍽️ Tous les restaurants proches*\n📍 Partagez votre position pour voir les établissements autour de vous.",
        rechercheAll: "*🔎 Recherche de tous les restaurants à proximité…*",
        titreAll: "Restaurants à proximité",
        traditionnelSelect: "*🍽️ Cuisine traditionnelle*\n📍 Partagez votre position pour voir les établissements les plus proches.",
        pizzaSelect: "*🍕 Pizza*\n📍 Partagez votre position pour voir les établissements les plus proches.",
        sushiSelect: "*🍣 Sushi*\n📍 Partagez votre position pour voir les établissements les plus proches.",
        fastfoodSelect: "*🍔 Fast-food*\n📍 Partagez votre position pour voir les établissements les plus proches.",
        snackSelect: "*🥙 Snack*\n📍 Partagez votre position pour voir les établissements les plus proches.",
        couscousSelect: "*🍲 Couscous*\n📍 Partagez votre position pour voir les établissements les plus proches.",

        rechercheTraditionnel: "*🔎 Recherche des restaurants traditionnels à proximité…*",
        recherchePizza: "*🔎 Recherche des pizzerias à proximité…*",
        rechercheSushi: "*🔎 Recherche des restaurants de sushi à proximité…*",
        rechercheFastfood: "*🔎 Recherche des fast-foods à proximité…*",
        rechercheSnack: "*🔎 Recherche des snacks à proximité…*",
        rechercheCouscous: "*🔎 Recherche des restaurants de couscous à proximité…*",

        titreTraditionnel: "Restaurants traditionnels à proximité",
        titrePizza: "Pizzerias à proximité",
        titreSushi: "Restaurants de sushi à proximité",
        titreFastfood: "Fast-foods à proximité",
        titreSnack: "Snacks à proximité",
        titreCouscous: "Restaurants de couscous à proximité",

        premiumPartner: "⭐ Annonce sponsorisée — Partenaire Premium",
        sectionSponsored: "⭐ *Annonces sponsorisées à proximité*",
        positionPrivacy: "🔒 Votre position sert uniquement à cette recherche et n'est pas enregistrée.",
        osmAttribution: "Données établissements © OpenStreetMap contributors — ODbL\nhttps://www.openstreetmap.org/copyright",

        halalOwnerDeclaration: "☪️ Option halal indiquée par l'établissement",
        halalOfficialSource: "☪️ Option halal indiquée sur une source officielle de l'établissement",
        halalOsmSource: "☪️ Option halal indiquée dans les données OpenStreetMap — à confirmer",
        dietaryDisclaimer: "ℹ️ Les options alimentaires sont déclaratives ou issues de sources publiques. Confirmez-les directement auprès de l'établissement.",
        sectionNearby: "📍 *Les établissements les plus proches*",

        aucunResultat: (service, rayonKm = 20) =>
            `Aucun résultat trouvé pour « ${service} » dans un rayon de ${rayonKm} km.\nEssayez une autre position ou une catégorie différente.`,
        entete: (titre, emoji = "🍽️") => `${emoji} *${titre}*\n\n📍 Résultats autour de votre position\n📏 Classés par distance dans chaque section\n━━━━━━━━━━━━━━━━━━\n\n`,
        commandItinerary: "CARTE",
        commandCall: "APPEL",
        commandWebsite: "SITE",
        actionItinerary: "Itinéraire",
        actionCall: "Appeler",
        actionWebsite: "Voir le restaurant",
        actionHelp: "💡 Cliquez directement sur le lien 🗺️ Itinéraire, le numéro ou le site affiché.",
        actionExpired: "Ces résultats ont expiré. Relancez une recherche depuis le menu.",
        actionUnavailable: "Cette action n'est pas disponible pour cet établissement.",
        erreurTechnique: "😕 Une erreur technique est survenue. Réessayez dans un instant.",
        erreurPosition: "Pour utiliser ce service, partagez votre position depuis WhatsApp : 📎 > Position.",
        commandeInconnue: "Je n'ai pas compris. Tapez *menu* pour revoir les options ou *lang* pour changer de langue.",
        langueInvalide: "Langue non reconnue. Choisissez FR, EN, AR ou ES.",
        legalIntro1: "*Mentions légales et conditions d'utilisation :*\n\n",
        legalIntro2: "*Politique de confidentialité et RGPD :*\n\n",
        erreurLegal: "Une erreur est survenue pendant la lecture des documents juridiques.",
        statsGerantResultat: (nom, vues) =>
            `📊 *${nom}*\n\nVotre fiche a été vue *${vues}* fois par des utilisateurs de Salsabil Tech.\n\n💡 Ce chiffre grandit à chaque fois qu'un utilisateur voit votre établissement dans une recherche.`,
        statsGerantCodeInvalide: "Ce code n'est pas reconnu. Vérifiez le code qui vous a été transmis, ou contactez-nous si besoin.",
        statsGerantAssocieAutre: "Ce code est déjà associé à un autre numéro WhatsApp. Contactez-nous si vous pensez qu'il s'agit d'une erreur.",
        gerantCommandesDisponibles:
            "🛠️ *Gérez votre fiche à tout moment :*\n\n" +
            "📍 *MAPOSITION* — mettre à jour la position de votre établissement\n" +
            "📞 *MONTEL 0320456789* — mettre à jour votre téléphone\n" +
            "🌐 *MONSITE https://monsite.fr* — mettre à jour votre site\n" +
            "🍽️ *MONMENU* — envoyer une photo ou un PDF de votre menu et vos prix",
        gerantPasAssocie: "Vous n'êtes associé à aucun restaurant pour le moment. Envoyez d'abord le code qui vous a été transmis.",
        gerantPositionDemande: "📍 Partagez maintenant la nouvelle position de votre établissement : 📎 > Position.",
        gerantPositionMaj: "✅ Position mise à jour avec succès.",
        gerantTelInvalide: "Merci d'indiquer un numéro valide après MONTEL, par exemple : MONTEL 0320456789",
        gerantTelMaj: (tel) => `✅ Téléphone mis à jour : ${tel}`,
        gerantSiteInvalide: "Merci d'indiquer un lien valide après MONSITE, par exemple : MONSITE https://monrestaurant.fr",
        gerantSiteMaj: (site) => `✅ Site mis à jour : ${site}`,
        gerantMenuDemande: "🍽️ Envoyez maintenant une photo (ou un PDF) de votre menu et vos prix.",
        gerantMenuMaj: "✅ Menu mis à jour avec succès. Il sera bientôt visible par vos clients.",
        gerantMenuTropLourd: "Ce fichier est trop volumineux (5 Mo maximum). Essayez une photo plus légère.",
        gerantMenuFormatInvalide: "Merci d'envoyer une photo ou un PDF pour votre menu.",

        incitationPremiumTraditionnel: MESSAGE_PREMIUM.FR,
        incitationPremiumPizza: MESSAGE_PREMIUM.FR,
        incitationPremiumSushi: MESSAGE_PREMIUM.FR,
        incitationPremiumFastfood: MESSAGE_PREMIUM.FR,
        incitationPremiumSnack: MESSAGE_PREMIUM.FR,
        incitationPremiumCouscous: MESSAGE_PREMIUM.FR
    },

    EN: {
        code: "en",
        nomLangue: "English",
        direction: "ltr",

        menuPrincipal:
            "🌍 *Salsabil Tech*\n" +
            "━━━━━━━━━━━━━━━━━━\n\n" +
            "8️⃣ 🎁 *RESTAURANT OWNER? Save time*\n" +
            "Free QR ordering for 14 days → type *8*\n\n" +
            "📍 *Discover restaurants around you*\n" +
            "_Nearby places, world cuisines and source-attributed information._\n\n" +
            "🍴 Choose a category:\n\n" +
            "1️⃣ 📍 All nearby restaurants\n" +
            "2️⃣ 🍔 Fast food and street food\n" +
            "3️⃣ 🍕 Pizza and Italian cuisine\n" +
            "4️⃣ 🍣 Sushi and Asian cuisine\n" +
            "5️⃣ 🌍 Traditional and world cuisines\n" +
            "6️⃣ 🥙 Snacks and light bites\n" +
            "7️⃣ 🍲 Couscous and Maghrebi cuisine\n" +
            "9️⃣ 📜 Legal notice and privacy\n\n" +
            "━━━━━━━━━━━━━━━━━━\n" +
            "📌 _Reply with the matching number._\n" +
            "🌐 Type *lang* to change language.\n" +
            "🧪 _Beta version: some information may be incomplete._",

        allSelect: "*🍽️ All nearby restaurants*\n📍 Share your location to see places around you.",
        rechercheAll: "*🔎 Searching for all nearby restaurants…*",
        titreAll: "Nearby restaurants",
        traditionnelSelect: "*🍽️ Traditional cuisine*\n📍 Share your location to see the nearest places.",
        pizzaSelect: "*🍕 Pizza*\n📍 Share your location to see the nearest places.",
        sushiSelect: "*🍣 Sushi*\n📍 Share your location to see the nearest places.",
        fastfoodSelect: "*🍔 Fast food*\n📍 Share your location to see the nearest places.",
        snackSelect: "*🥙 Snacks*\n📍 Share your location to see the nearest places.",
        couscousSelect: "*🍲 Couscous*\n📍 Share your location to see the nearest places.",

        rechercheTraditionnel: "*🔎 Searching for nearby traditional restaurants…*",
        recherchePizza: "*🔎 Searching for nearby pizzerias…*",
        rechercheSushi: "*🔎 Searching for nearby sushi restaurants…*",
        rechercheFastfood: "*🔎 Searching for nearby fast-food places…*",
        rechercheSnack: "*🔎 Searching for nearby snack places…*",
        rechercheCouscous: "*🔎 Searching for nearby couscous restaurants…*",

        titreTraditionnel: "Nearby traditional restaurants",
        titrePizza: "Nearby pizzerias",
        titreSushi: "Nearby sushi restaurants",
        titreFastfood: "Nearby fast-food places",
        titreSnack: "Nearby snack places",
        titreCouscous: "Nearby couscous restaurants",

        premiumPartner: "⭐ Sponsored listing — Premium Partner",
        sectionSponsored: "⭐ *Nearby sponsored listings*",
        positionPrivacy: "🔒 Your location is used only for this search and is not stored.",
        osmAttribution: "Business data © OpenStreetMap contributors — ODbL\nhttps://www.openstreetmap.org/copyright",

        halalOwnerDeclaration: "☪️ Halal option stated by the business",
        halalOfficialSource: "☪️ Halal option shown on an official business source",
        halalOsmSource: "☪️ Halal option listed in OpenStreetMap data — please confirm",
        dietaryDisclaimer: "ℹ️ Dietary options are declarative or come from public sources. Please confirm them directly with the business.",
        sectionNearby: "📍 *Nearest places*",

        aucunResultat: (service, rayonKm = 20) =>
            `No results were found for "${service}" within ${rayonKm} km.\nTry another location or category.`,
        entete: (titre, emoji = "🍽️") => `${emoji} *${titre}*\n\n📍 Results around your location\n📏 Sorted by distance within each section\n━━━━━━━━━━━━━━━━━━\n\n`,
        commandItinerary: "MAP",
        commandCall: "CALL",
        commandWebsite: "SITE",
        actionItinerary: "Directions",
        actionCall: "Call",
        actionWebsite: "View restaurant",
        actionHelp: "💡 Tap the 🗺️ Directions link, the phone number or the website shown.",
        actionExpired: "These results have expired. Start a new search from the menu.",
        actionUnavailable: "This action is not available for this place.",
        erreurTechnique: "😕 A technical error occurred. Please try again shortly.",
        erreurPosition: "To use this service, share your location from WhatsApp: 📎 > Location.",
        commandeInconnue: "I didn't understand. Type *menu* to see the options or *lang* to change language.",
        langueInvalide: "Language not recognized. Choose FR, EN, AR or ES.",
        legalIntro1: "*Legal notice and terms of use:*\n\n",
        legalIntro2: "*Privacy policy:*\n\n",
        erreurLegal: "An error occurred while reading the legal documents.",
        statsGerantResultat: (nom, vues) =>
            `📊 *${nom}*\n\nYour listing has been viewed *${vues}* times by Salsabil Tech users.\n\n💡 This number grows every time a user sees your business in a search.`,
        statsGerantCodeInvalide: "This code was not recognized. Please check the code you were given, or contact us if needed.",
        statsGerantAssocieAutre: "This code is already linked to another WhatsApp number. Contact us if you think this is a mistake.",
        gerantCommandesDisponibles:
            "🛠️ *Manage your listing anytime:*\n\n" +
            "📍 *MAPOSITION* — update your business location\n" +
            "📞 *MONTEL 0320456789* — update your phone number\n" +
            "🌐 *MONSITE https://yoursite.com* — update your website\n" +
            "🍽️ *MONMENU* — send a photo or PDF of your menu and prices",
        gerantPasAssocie: "You are not linked to any restaurant yet. Send the code you were given first.",
        gerantPositionDemande: "📍 Now share your business's new location: 📎 > Location.",
        gerantPositionMaj: "✅ Location updated successfully.",
        gerantTelInvalide: "Please provide a valid number after MONTEL, e.g.: MONTEL 0320456789",
        gerantTelMaj: (tel) => `✅ Phone number updated: ${tel}`,
        gerantSiteInvalide: "Please provide a valid link after MONSITE, e.g.: MONSITE https://yourrestaurant.com",
        gerantSiteMaj: (site) => `✅ Website updated: ${site}`,
        gerantMenuDemande: "🍽️ Now send a photo (or a PDF) of your menu and prices.",
        gerantMenuMaj: "✅ Menu updated successfully. It will soon be visible to your customers.",
        gerantMenuTropLourd: "This file is too large (5 MB maximum). Try a lighter photo.",
        gerantMenuFormatInvalide: "Please send a photo or a PDF for your menu.",

        incitationPremiumTraditionnel: MESSAGE_PREMIUM.EN,
        incitationPremiumPizza: MESSAGE_PREMIUM.EN,
        incitationPremiumSushi: MESSAGE_PREMIUM.EN,
        incitationPremiumFastfood: MESSAGE_PREMIUM.EN,
        incitationPremiumSnack: MESSAGE_PREMIUM.EN,
        incitationPremiumCouscous: MESSAGE_PREMIUM.EN
    },

    AR: {
        code: "ar",
        nomLangue: "العربية",
        direction: "rtl",

        menuPrincipal:
            "🌍 *سلسبيل تك*\n" +
            "━━━━━━━━━━━━━━━━━━\n\n" +
            "8️⃣ 🎁 *صاحب مطعم؟ وفّر وقتك*\n" +
            "الطلب برمز QR مجاناً لمدة 14 يوماً ← اكتب *8*\n\n" +
            "📍 *اكتشف المطاعم القريبة منك*\n" +
            "_أماكن قريبة ومطابخ عالمية ومعلومات منسوبة إلى مصدرها._\n\n" +
            "🍴 اختر الفئة:\n\n" +
            "1️⃣ 📍 جميع المطاعم القريبة\n" +
            "2️⃣ 🍔 الوجبات السريعة وطعام الشارع\n" +
            "3️⃣ 🍕 البيتزا والمطبخ الإيطالي\n" +
            "4️⃣ 🍣 السوشي والمطبخ الآسيوي\n" +
            "5️⃣ 🌍 المأكولات التقليدية والعالمية\n" +
            "6️⃣ 🥙 السناك والوجبات الخفيفة\n" +
            "7️⃣ 🍲 الكسكس والمطبخ المغاربي\n" +
            "9️⃣ 📜 الشروط القانونية والخصوصية\n\n" +
            "━━━━━━━━━━━━━━━━━━\n" +
            "📌 _أرسل الرقم المناسب._\n" +
            "🌐 اكتب *lang* لتغيير اللغة.\n" +
            "🧪 _نسخة تجريبية: قد تكون بعض المعلومات غير مكتملة._",

        allSelect: "*🍽️ جميع المطاعم القريبة*\n📍 شارك موقعك لرؤية الأماكن القريبة منك.",
        rechercheAll: "*🔎 جارٍ البحث عن جميع المطاعم القريبة…*",
        titreAll: "المطاعم القريبة",
        traditionnelSelect: "*🍽️ مأكولات تقليدية*\n📍 شارك موقعك لرؤية أقرب الأماكن.",
        pizzaSelect: "*🍕 بيتزا*\n📍 شارك موقعك لرؤية أقرب الأماكن.",
        sushiSelect: "*🍣 سوشي*\n📍 شارك موقعك لرؤية أقرب الأماكن.",
        fastfoodSelect: "*🍔 وجبات سريعة*\n📍 شارك موقعك لرؤية أقرب الأماكن.",
        snackSelect: "*🥙 سناك*\n📍 شارك موقعك لرؤية أقرب الأماكن.",
        couscousSelect: "*🍲 كسكس*\n📍 شارك موقعك لرؤية أقرب الأماكن.",

        rechercheTraditionnel: "*🔎 جارٍ البحث عن مطاعم تقليدية قريبة…*",
        recherchePizza: "*🔎 جارٍ البحث عن مطاعم بيتزا قريبة…*",
        rechercheSushi: "*🔎 جارٍ البحث عن مطاعم سوشي قريبة…*",
        rechercheFastfood: "*🔎 جارٍ البحث عن مطاعم وجبات سريعة قريبة…*",
        rechercheSnack: "*🔎 جارٍ البحث عن محلات سناك قريبة…*",
        rechercheCouscous: "*🔎 جارٍ البحث عن مطاعم كسكس قريبة…*",

        titreTraditionnel: "مطاعم تقليدية قريبة",
        titrePizza: "مطاعم بيتزا قريبة",
        titreSushi: "مطاعم سوشي قريبة",
        titreFastfood: "مطاعم وجبات سريعة قريبة",
        titreSnack: "محلات سناك قريبة",
        titreCouscous: "مطاعم كسكس قريبة",

        premiumPartner: "⭐ إعلان ممول — شريك مميز",
        sectionSponsored: "⭐ *إعلانات ممولة قريبة*",
        positionPrivacy: "🔒 يُستخدم موقعك لهذا البحث فقط ولا يتم حفظه.",
        osmAttribution: "بيانات الأماكن © مساهمو OpenStreetMap — ODbL\nhttps://www.openstreetmap.org/copyright",

        halalOwnerDeclaration: "☪️ خيار حلال مذكور من طرف المطعم",
        halalOfficialSource: "☪️ خيار حلال مذكور في مصدر رسمي للمطعم",
        halalOsmSource: "☪️ خيار حلال مذكور في بيانات OpenStreetMap — يرجى التأكد",
        dietaryDisclaimer: "ℹ️ الخيارات الغذائية تصريحية أو مأخوذة من مصادر عامة. يرجى تأكيدها مباشرة مع المطعم.",
        sectionNearby: "📍 *أقرب الأماكن*",

        aucunResultat: (service, rayonKm = 20) =>
            `لم نعثر على نتائج لـ «${service}» ضمن نطاق ${rayonKm} كم.\nجرّب موقعاً أو فئة أخرى.`,
        entete: (titre, emoji = "🍽️") => `${emoji} *${titre}*\n\n📍 نتائج حول موقعك\n📏 مرتبة حسب المسافة داخل كل قسم\n━━━━━━━━━━━━━━━━━━\n\n`,
        commandItinerary: "خريطة",
        commandCall: "اتصال",
        commandWebsite: "موقع",
        actionItinerary: "الاتجاهات",
        actionCall: "اتصال",
        actionWebsite: "عرض المطعم",
        actionHelp: "💡 اضغط مباشرة على رابط 🗺️ الاتجاهات أو الرقم أو الموقع المعروض.",
        actionExpired: "انتهت صلاحية هذه النتائج. ابدأ بحثاً جديداً من القائمة.",
        actionUnavailable: "هذا الإجراء غير متوفر لهذا المكان.",
        erreurTechnique: "😕 حدث خطأ تقني. يرجى المحاولة بعد قليل.",
        erreurPosition: "لاستخدام هذه الخدمة، شارك موقعك من واتساب: 📎 > الموقع.",
        commandeInconnue: "لم أفهم الرسالة. اكتب *menu* لرؤية الخيارات أو *lang* لتغيير اللغة.",
        langueInvalide: "اللغة غير معروفة. اختر FR أو EN أو AR أو ES.",
        legalIntro1: "*الشروط القانونية وشروط الاستخدام:*\n\n",
        legalIntro2: "*سياسة الخصوصية:*\n\n",
        erreurLegal: "حدث خطأ أثناء قراءة المستندات القانونية.",
        statsGerantResultat: (nom, vues) =>
            `📊 *${nom}*\n\nتمت مشاهدة صفحتك *${vues}* مرة من طرف مستخدمي سلسبيل تك.\n\n💡 يزداد هذا الرقم في كل مرة يرى فيها مستخدم مطعمك ضمن نتائج البحث.`,
        statsGerantCodeInvalide: "هذا الرمز غير معروف. تحقق من الرمز الذي أُرسل إليك، أو تواصل معنا عند الحاجة.",
        statsGerantAssocieAutre: "هذا الرمز مرتبط بالفعل برقم واتساب آخر. تواصل معنا إذا كنت تعتقد أن هذا خطأ.",
        gerantCommandesDisponibles:
            "🛠️ *أدر صفحتك في أي وقت:*\n\n" +
            "📍 *MAPOSITION* — لتحديث موقع مطعمك\n" +
            "📞 *MONTEL 0320456789* — لتحديث رقم هاتفك\n" +
            "🌐 *MONSITE https://monsite.fr* — لتحديث موقعك الإلكتروني\n" +
            "🍽️ *MONMENU* — لإرسال صورة أو ملف PDF لقائمة الطعام والأسعار",
        gerantPasAssocie: "أنت غير مرتبط بأي مطعم حالياً. أرسل أولاً الرمز الذي تم إرساله إليك.",
        gerantPositionDemande: "📍 شارك الآن الموقع الجديد لمطعمك: 📎 > الموقع.",
        gerantPositionMaj: "✅ تم تحديث الموقع بنجاح.",
        gerantTelInvalide: "يرجى إدخال رقم صحيح بعد MONTEL، مثال: MONTEL 0320456789",
        gerantTelMaj: (tel) => `✅ تم تحديث رقم الهاتف: ${tel}`,
        gerantSiteInvalide: "يرجى إدخال رابط صحيح بعد MONSITE، مثال: MONSITE https://monrestaurant.fr",
        gerantSiteMaj: (site) => `✅ تم تحديث الموقع الإلكتروني: ${site}`,
        gerantMenuDemande: "🍽️ أرسل الآن صورة (أو ملف PDF) لقائمة الطعام والأسعار.",
        gerantMenuMaj: "✅ تم تحديث القائمة بنجاح. ستكون مرئية قريباً لعملائك.",
        gerantMenuTropLourd: "هذا الملف كبير جداً (5 ميغابايت كحد أقصى). جرّب صورة أخف.",
        gerantMenuFormatInvalide: "يرجى إرسال صورة أو ملف PDF لقائمة الطعام.",

        incitationPremiumTraditionnel: MESSAGE_PREMIUM.AR,
        incitationPremiumPizza: MESSAGE_PREMIUM.AR,
        incitationPremiumSushi: MESSAGE_PREMIUM.AR,
        incitationPremiumFastfood: MESSAGE_PREMIUM.AR,
        incitationPremiumSnack: MESSAGE_PREMIUM.AR,
        incitationPremiumCouscous: MESSAGE_PREMIUM.AR
    },

    ES: {
        code: "es",
        nomLangue: "Español",
        direction: "ltr",

        menuPrincipal:
            "🌍 *Salsabil Tech*\n" +
            "━━━━━━━━━━━━━━━━━━\n\n" +
            "8️⃣ 🎁 *¿DUEÑO DE RESTAURANTE? Ahorra tiempo*\n" +
            "Pedidos con QR gratis durante 14 días → escribe *8*\n\n" +
            "📍 *Descubre restaurantes cerca de ti*\n" +
            "_Lugares cercanos, cocinas del mundo e información atribuida a su fuente._\n\n" +
            "🍴 Elige una categoría:\n\n" +
            "1️⃣ 📍 Todos los restaurantes cercanos\n" +
            "2️⃣ 🍔 Comida rápida y callejera\n" +
            "3️⃣ 🍕 Pizza y cocina italiana\n" +
            "4️⃣ 🍣 Sushi y cocina asiática\n" +
            "5️⃣ 🌍 Cocina tradicional y del mundo\n" +
            "6️⃣ 🥙 Snacks y comidas ligeras\n" +
            "7️⃣ 🍲 Cuscús y cocina magrebí\n" +
            "9️⃣ 📜 Aviso legal y privacidad\n\n" +
            "━━━━━━━━━━━━━━━━━━\n" +
            "📌 _Responde con el número correspondiente._\n" +
            "🌐 Escribe *lang* para cambiar de idioma.\n" +
            "🧪 _Versión beta: algunos datos pueden estar incompletos._",

        allSelect: "*🍽️ Todos los restaurantes cercanos*\n📍 Comparte tu ubicación para ver los lugares cercanos.",
        rechercheAll: "*🔎 Buscando todos los restaurantes cercanos…*",
        titreAll: "Restaurantes cercanos",
        traditionnelSelect: "*🍽️ Cocina tradicional*\n📍 Comparte tu ubicación para ver los lugares más cercanos.",
        pizzaSelect: "*🍕 Pizza*\n📍 Comparte tu ubicación para ver los lugares más cercanos.",
        sushiSelect: "*🍣 Sushi*\n📍 Comparte tu ubicación para ver los lugares más cercanos.",
        fastfoodSelect: "*🍔 Comida rápida*\n📍 Comparte tu ubicación para ver los lugares más cercanos.",
        snackSelect: "*🥙 Snacks*\n📍 Comparte tu ubicación para ver los lugares más cercanos.",
        couscousSelect: "*🍲 Cuscús*\n📍 Comparte tu ubicación para ver los lugares más cercanos.",

        rechercheTraditionnel: "*🔎 Buscando restaurantes tradicionales cercanos…*",
        recherchePizza: "*🔎 Buscando pizzerías cercanas…*",
        rechercheSushi: "*🔎 Buscando restaurantes de sushi cercanos…*",
        rechercheFastfood: "*🔎 Buscando locales de comida rápida cercanos…*",
        rechercheSnack: "*🔎 Buscando snacks cercanos…*",
        rechercheCouscous: "*🔎 Buscando restaurantes de cuscús cercanos…*",

        titreTraditionnel: "Restaurantes tradicionales cercanos",
        titrePizza: "Pizzerías cercanas",
        titreSushi: "Restaurantes de sushi cercanos",
        titreFastfood: "Locales de comida rápida cercanos",
        titreSnack: "Snacks cercanos",
        titreCouscous: "Restaurantes de cuscús cercanos",

        premiumPartner: "⭐ Anuncio patrocinado — Socio Premium",
        sectionSponsored: "⭐ *Anuncios patrocinados cercanos*",
        positionPrivacy: "🔒 Tu ubicación se utiliza solo para esta búsqueda y no se almacena.",
        osmAttribution: "Datos de establecimientos © colaboradores de OpenStreetMap — ODbL\nhttps://www.openstreetmap.org/copyright",

        halalOwnerDeclaration: "☪️ Opción halal indicada por el establecimiento",
        halalOfficialSource: "☪️ Opción halal indicada en una fuente oficial del establecimiento",
        halalOsmSource: "☪️ Opción halal indicada en OpenStreetMap — confirma con el establecimiento",
        dietaryDisclaimer: "ℹ️ Las opciones alimentarias son declarativas o proceden de fuentes públicas. Confírmalas directamente con el establecimiento.",
        sectionNearby: "📍 *Establecimientos más cercanos*",

        aucunResultat: (service, rayonKm = 20) =>
            `No encontramos resultados para «${service}» en un radio de ${rayonKm} km.\nPrueba otra ubicación o categoría.`,
        entete: (titre, emoji = "🍽️") => `${emoji} *${titre}*\n\n📍 Resultados alrededor de tu ubicación\n📏 Ordenados por distancia dentro de cada sección\n━━━━━━━━━━━━━━━━━━\n\n`,
        commandItinerary: "MAPA",
        commandCall: "LLAMAR",
        commandWebsite: "SITIO",
        actionItinerary: "Cómo llegar",
        actionCall: "Llamar",
        actionWebsite: "Ver restaurante",
        actionHelp: "💡 Pulsa directamente el enlace 🗺️ Cómo llegar, el número o el sitio mostrado.",
        actionExpired: "Estos resultados han caducado. Inicia una nueva búsqueda desde el menú.",
        actionUnavailable: "Esta acción no está disponible para este establecimiento.",
        erreurTechnique: "😕 Se produjo un error técnico. Inténtalo de nuevo en unos instantes.",
        erreurPosition: "Para utilizar este servicio, comparte tu ubicación desde WhatsApp: 📎 > Ubicación.",
        commandeInconnue: "No entendí el mensaje. Escribe *menu* para ver las opciones o *lang* para cambiar de idioma.",
        langueInvalide: "Idioma no reconocido. Elige FR, EN, AR o ES.",
        legalIntro1: "*Aviso legal y condiciones de uso:*\n\n",
        legalIntro2: "*Política de privacidad:*\n\n",
        erreurLegal: "Se produjo un error al leer los documentos legales.",
        statsGerantResultat: (nom, vues) =>
            `📊 *${nom}*\n\nTu ficha ha sido vista *${vues}* veces por usuarios de Salsabil Tech.\n\n💡 Este número aumenta cada vez que un usuario ve tu establecimiento en una búsqueda.`,
        statsGerantCodeInvalide: "Este código no fue reconocido. Verifica el código que te dimos, o contáctanos si es necesario.",
        statsGerantAssocieAutre: "Este código ya está vinculado a otro número de WhatsApp. Contáctanos si crees que es un error.",
        gerantCommandesDisponibles:
            "🛠️ *Gestiona tu ficha en cualquier momento:*\n\n" +
            "📍 *MAPOSITION* — actualizar la ubicación de tu establecimiento\n" +
            "📞 *MONTEL 0320456789* — actualizar tu teléfono\n" +
            "🌐 *MONSITE https://tusitio.com* — actualizar tu sitio web\n" +
            "🍽️ *MONMENU* — enviar una foto o un PDF de tu menú y precios",
        gerantPasAssocie: "Aún no estás vinculado a ningún restaurante. Envía primero el código que te dimos.",
        gerantPositionDemande: "📍 Comparte ahora la nueva ubicación de tu establecimiento: 📎 > Ubicación.",
        gerantPositionMaj: "✅ Ubicación actualizada correctamente.",
        gerantTelInvalide: "Indica un número válido después de MONTEL, por ejemplo: MONTEL 0320456789",
        gerantTelMaj: (tel) => `✅ Teléfono actualizado: ${tel}`,
        gerantSiteInvalide: "Indica un enlace válido después de MONSITE, por ejemplo: MONSITE https://turestaurante.com",
        gerantSiteMaj: (site) => `✅ Sitio web actualizado: ${site}`,
        gerantMenuDemande: "🍽️ Envía ahora una foto (o un PDF) de tu menú y precios.",
        gerantMenuMaj: "✅ Menú actualizado correctamente. Pronto será visible para tus clientes.",
        gerantMenuTropLourd: "Este archivo es demasiado grande (5 MB máximo). Prueba con una foto más ligera.",
        gerantMenuFormatInvalide: "Envía una foto o un PDF para tu menú.",

        incitationPremiumTraditionnel: MESSAGE_PREMIUM.ES,
        incitationPremiumPizza: MESSAGE_PREMIUM.ES,
        incitationPremiumSushi: MESSAGE_PREMIUM.ES,
        incitationPremiumFastfood: MESSAGE_PREMIUM.ES,
        incitationPremiumSnack: MESSAGE_PREMIUM.ES,
        incitationPremiumCouscous: MESSAGE_PREMIUM.ES
    }
};

// Suggestion uniquement. Les pays multilingues ne doivent pas imposer une
// langue : l'utilisateur confirme toujours son choix au premier contact.
const INDICATIFS_LANGUE = [
    // Arabe
    ["212", "AR"], ["213", "AR"], ["216", "AR"], ["218", "AR"],
    ["222", "AR"], ["249", "AR"], ["966", "AR"], ["967", "AR"],
    ["971", "AR"], ["974", "AR"], ["973", "AR"], ["965", "AR"],
    ["968", "AR"], ["962", "AR"], ["963", "AR"], ["964", "AR"],
    ["961", "AR"], ["970", "AR"], ["20", "AR"],

    // Français
    ["221", "FR"], ["223", "FR"], ["224", "FR"], ["225", "FR"],
    ["226", "FR"], ["227", "FR"], ["228", "FR"], ["229", "FR"],
    ["230", "FR"], ["237", "FR"], ["241", "FR"], ["242", "FR"],
    ["243", "FR"], ["253", "FR"], ["261", "FR"], ["262", "FR"],
    ["508", "FR"], ["509", "FR"], ["590", "FR"], ["594", "FR"],
    ["596", "FR"], ["33", "FR"],

    // Espagnol
    ["593", "ES"], ["595", "ES"], ["598", "ES"], ["591", "ES"],
    ["502", "ES"], ["503", "ES"], ["504", "ES"], ["505", "ES"],
    ["506", "ES"], ["507", "ES"], ["51", "ES"], ["52", "ES"],
    ["53", "ES"], ["54", "ES"], ["56", "ES"], ["57", "ES"],
    ["58", "ES"], ["34", "ES"]
];

function normaliserCodeLangue(langue) {
    return String(langue || "").trim().toUpperCase();
}

function detecterLangueDepuisChatId(chatId) {
    const numero = String(chatId || "")
        .split("@")[0]
        .replace(/\D/g, "");

    if (!numero) {
        return "EN";
    }

    const correspondance = INDICATIFS_LANGUE
        .filter(([indicatif]) => numero.startsWith(indicatif))
        .sort((a, b) => b[0].length - a[0].length)[0];

    return correspondance ? correspondance[1] : "EN";
}

function obtenirTraduction(langue) {
    const code = normaliserCodeLangue(langue);
    return TRADUCTIONS[code] || TRADUCTIONS.EN;
}

function langueValide(code) {
    const langue = normaliserCodeLangue(code);
    return Object.prototype.hasOwnProperty.call(TRADUCTIONS, langue);
}

require("./i18n-gerant").ajouterTraductionsGerant(TRADUCTIONS);

module.exports = {
    LANGUES_SUPPORTEES,
    TRADUCTIONS,
    detecterLangueDepuisChatId,
    obtenirTraduction,
    langueValide
};
