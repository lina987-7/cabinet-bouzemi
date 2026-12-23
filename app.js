/* ==========================================================================
   Cabinet dentaire Bouzemi Seif Eddine — static version
   Pure HTML + CSS + JavaScript. No framework, no build step, no backend.
   Language switching (FR / AR / EN), RTL, mobile menu, FAQ, reveal animations
   and the appointment form (opens WhatsApp with a pre-filled message).
   ========================================================================== */
(function () {
  'use strict';

  var SITE = {"profile":{"id":1,"name_fr":"Cabinet dentaire Bouzemi Seif Eddine","name_ar":"عيادة أسنان بوزمي سيف الدين","name_en":"Bouzemi Seif Eddine Dental Clinic","dentist_name_fr":"Dr Bouzemi Seif Eddine","dentist_name_ar":"الدكتور بوزمي سيف الدين","dentist_name_en":"Dr Bouzemi Seif Eddine","phone":"0558 12 15 56","phone_intl":"+213558121556","whatsapp":"213558121556","address_fr":"Les allées du 20 août 1955, Skikda 21000, Algérie","address_ar":"ألاي دو 20 أوت 1955، سكيكدة 21000، الجزائر","address_en":"Les allées du 20 août 1955, Skikda 21000, Algeria","plus_code":"VW96+MC Skikda","lat":36.8691,"lng":6.911,"directions_url":"https://www.google.com/maps/dir/?api=1&destination=VW96%2BMC%20Skikda%2C%20Algeria","maps_place_url":"https://www.google.com/maps/search/?api=1&query=VW96%2BMC%20Skikda%2C%20Algeria","google_reviews_url":"https://www.google.com/search?q=Cabinet+dentaire+Bouzemi+Seif+Eddine+Skikda+avis","rating":4.9,"review_count":27,"facebook_url":null,"instagram_url":null,"hero_image":"images/hero-smile.jpg","case_before_image":"images/case-before.jpg","case_after_image":"images/case-after.jpg","tagline_fr":"Des soins dentaires attentifs pour toute la famille, au cœur de Skikda.","tagline_ar":"رعاية أسنان متأنية لكل أفراد العائلة، في قلب مدينة سكيكدة.","tagline_en":"Attentive dental care for the whole family, in the heart of Skikda.","about_fr":"Situé aux allées du 20 août 1955, le cabinet dentaire Bouzemi Seif Eddine accueille adultes et enfants pour des soins dentaires complets : prévention, soins conservateurs, prothèses, implants, orthodontie et esthétique du sourire.","about_ar":"تقع عيادة أسنان بوزمي سيف الدين في ألاي دو 20 أوت 1955 وسط مدينة سكيكدة، وتستقبل البالغين والأطفال لعلاجات أسنان شاملة: الوقاية، العلاجات المحافظة، التركيبات، الزراعة، تقويم الأسنان وجمال الابتسامة.","about_en":"Located on Les allées du 20 août 1955 in central Skikda, Bouzemi Seif Eddine Dental Clinic welcomes adults and children for comprehensive dental care: prevention, restorative treatments, prosthetics, implants, orthodontics and smile aesthetics.","doctor_bio_fr":"Le Dr Bouzemi Seif Eddine vous reçoit dans son cabinet à Skikda et vous accompagne à chaque étape de votre traitement, de la première consultation au suivi.","doctor_bio_ar":"يستقبلكم الدكتور بوزمي سيف الدين في عيادته بسكيكدة ويرافقكم في كل مراحل علاجكم، من الاستشارة الأولى إلى المتابعة.","doctor_bio_en":"Dr Bouzemi Seif Eddine welcomes you to his practice in Skikda and supports you at every step of your treatment, from the first consultation to follow-up.","updated_at":"2026-12-19T19:00:07.931102+00:00"},"services":[{"id":1,"slug":"consultation","icon":"stethoscope","title_fr":"Consultation","title_ar":"استشارة","title_en":"Consultation","desc_fr":"Examen complet de la bouche, diagnostic et plan de traitement expliqué clairement.","desc_ar":"فحص شامل للفم، تشخيص وخطة علاج مشروحة بوضوح.","desc_en":"Complete oral examination, diagnosis and a clearly explained treatment plan.","sort_order":1,"is_active":true},{"id":2,"slug":"detartrage","icon":"sparkles","title_fr":"Détartrage","title_ar":"تنظيف الجير","title_en":"Scaling & cleaning","desc_fr":"Nettoyage professionnel des dents et des gencives pour prévenir caries et inflammation.","desc_ar":"تنظيف احترافي للأسنان واللثة للوقاية من التسوس والالتهابات.","desc_en":"Professional cleaning of teeth and gums to prevent decay and inflammation.","sort_order":2,"is_active":true},{"id":3,"slug":"soins-devitalisation","icon":"shield","title_fr":"Soins et dévitalisation","title_ar":"العلاجات وعلاج العصب","title_en":"Fillings & root canals","desc_fr":"Traitement des caries et des dents infectées, avec des techniques douces et une anesthésie soignée.","desc_ar":"علاج التسوس والأسنان المصابة بعدوى، بتقنيات لطيفة وتخدير دقيق.","desc_en":"Treatment of cavities and infected teeth, with gentle techniques and careful anaesthesia.","sort_order":3,"is_active":true},{"id":4,"slug":"extraction","icon":"tooth","title_fr":"Extraction","title_ar":"قلع الأسنان","title_en":"Tooth extraction","desc_fr":"Extractions dentaires réalisées avec précaution et suivi post-opératoire.","desc_ar":"قلع الأسنان بحذر مع متابعة بعد العملية.","desc_en":"Tooth extractions performed carefully, with post-operative follow-up.","sort_order":4,"is_active":true},{"id":5,"slug":"protheses","icon":"crown","title_fr":"Prothèses","title_ar":"التركيبات","title_en":"Prosthetics","desc_fr":"Couronnes, bridges et prothèses amovibles pour restaurer la fonction et l’esthétique du sourire.","desc_ar":"تيجان، جسور وتركيبات متحركة لاستعادة وظيفة وجمال الابتسامة.","desc_en":"Crowns, bridges and removable dentures to restore function and smile aesthetics.","sort_order":5,"is_active":true},{"id":6,"slug":"implants","icon":"anchor","title_fr":"Implants","title_ar":"زراعة الأسنان","title_en":"Dental implants","desc_fr":"Remplacement des dents manquantes par implants dentaires, après bilan et étude de votre cas.","desc_ar":"تعويض الأسنان المفقودة بزراعة الأسنان، بعد فحص ودراسة حالتكم.","desc_en":"Replacing missing teeth with dental implants, after assessment of your case.","sort_order":6,"is_active":true},{"id":7,"slug":"blanchiment","icon":"sun","title_fr":"Blanchiment","title_ar":"تبييض الأسنان","title_en":"Teeth whitening","desc_fr":"Éclaircissement dentaire professionnel adapté à la sensibilité de vos dents.","desc_ar":"تبييض احترافي للأسنان يراعي حساسية أسنانكم.","desc_en":"Professional teeth whitening adapted to your teeth’s sensitivity.","sort_order":7,"is_active":true},{"id":8,"slug":"orthodontie","icon":"braces","title_fr":"Orthodontie","title_ar":"تقويم الأسنان","title_en":"Orthodontics","desc_fr":"Correction de l’alignement des dents et de l’occlusion, pour enfants et adultes.","desc_ar":"تصحيح اصطفاف الأسنان والإطباق، للأطفال والبالغين.","desc_en":"Correcting tooth alignment and bite, for children and adults.","sort_order":8,"is_active":true},{"id":9,"slug":"pedodontie","icon":"baby","title_fr":"Pédodontie","title_ar":"طب أسنان الأطفال","title_en":"Children’s dentistry","desc_fr":"Soins dentaires adaptés aux enfants, dans une ambiance rassurante.","desc_ar":"علاجات أسنان مخصصة للأطفال في جو مطمئن.","desc_en":"Dental care tailored to children, in a reassuring environment.","sort_order":9,"is_active":true},{"id":10,"slug":"urgences","icon":"siren","title_fr":"Urgences dentaires","title_ar":"حالات الأسنان المستعجلة","title_en":"Dental emergencies","desc_fr":"Douleur aiguë, dent cassée ou gonflement : appelez le cabinet pour être conseillé et orienté au plus vite.","desc_ar":"ألم شديد، سن مكسور أو تورم: اتصل بالعيادة للحصول على النصيحة والتوجيه في أقرب وقت.","desc_en":"Severe pain, a broken tooth or swelling: call the clinic to be advised and directed as quickly as possible.","sort_order":10,"is_active":true},{"id":11,"slug":"parodontologie","icon":"heart-pulse","title_fr":"Parodontologie","title_ar":"علاج اللثة","title_en":"Gum care (periodontics)","desc_fr":"Soins des gencives et prise en charge des inflammations parodontales.","desc_ar":"علاجات اللثة ومتابعة الالتهابات اللثوية.","desc_en":"Gum care and management of periodontal inflammation.","sort_order":11,"is_active":false},{"id":12,"slug":"facettes","icon":"gem","title_fr":"Facettes et esthétique du sourire","title_ar":"الفينير وتجميل الابتسامة","title_en":"Veneers & smile aesthetics","desc_fr":"Facettes céramiques et projets esthétiques du sourire, après étude du cas.","desc_ar":"فينير خزفي ومشاريع تجميل الابتسامة، بعد دراسة الحالة.","desc_en":"Ceramic veneers and smile aesthetics, after assessing your case.","sort_order":12,"is_active":false},{"id":13,"slug":"radiographie","icon":"scan-line","title_fr":"Radiographie et imagerie","title_ar":"الأشعة والتصوير","title_en":"Dental X-ray & imaging","desc_fr":"Radiographies dentaires pour préciser le diagnostic avant certains traitements.","desc_ar":"أشعة الأسنان لتوضيح التشخيص قبل بعض العلاجات.","desc_en":"Dental X-rays to refine the diagnosis before certain treatments.","sort_order":13,"is_active":false},{"id":14,"slug":"chirurgie-buccale","icon":"syringe","title_fr":"Chirurgie buccale","title_ar":"جراحة الفم","title_en":"Oral surgery","desc_fr":"Actes chirurgicaux plus complexes, réalisés après bilan et explication du déroulement.","desc_ar":"عمليات جراحية أكثر تعقيدًا، تُجرى بعد الفحص وشرح مراحل العمل.","desc_en":"More complex surgical procedures, carried out after assessment and a clear explanation.","sort_order":14,"is_active":false},{"id":15,"slug":"dents-de-sagesse","icon":"scissors","title_fr":"Dents de sagesse","title_ar":"أضراس العقل","title_en":"Wisdom teeth","desc_fr":"Prise en charge des dents de sagesse, de l’évaluation à l’extraction si nécessaire.","desc_ar":"متابعة أضراس العقل، من التقييم إلى القلع عند الضرورة.","desc_en":"Wisdom teeth care, from assessment to extraction if needed.","sort_order":15,"is_active":false},{"id":16,"slug":"greffe-osseuse","icon":"bone","title_fr":"Greffe osseuse et sinus lift","title_ar":"ترقيع العظم ورفع الجيب الأنفي","title_en":"Bone grafting & sinus lift","desc_fr":"Préparation du volume osseux nécessaire aux implants, lorsque c’est indiqué.","desc_ar":"تحضير الحجم العظمي اللازم لزراعة الأسنان عند الحاجة.","desc_en":"Preparing the bone volume needed for implants, when indicated.","sort_order":16,"is_active":false},{"id":17,"slug":"protheses-implants","icon":"layers","title_fr":"Prothèses sur implants","title_ar":"التركيبات على الزرعات","title_en":"Implant-supported prostheses","desc_fr":"Couronnes et bridges fixés sur implants pour remplacer une ou plusieurs dents.","desc_ar":"تيجان وجسور مثبتة على الزرعات لتعويض سن أو أكثر.","desc_en":"Crowns and bridges fixed on implants to replace one or more teeth.","sort_order":17,"is_active":false},{"id":18,"slug":"gouttieres","icon":"moon","title_fr":"Gouttières et bruxisme","title_ar":"واقيات الأسنان وصرير الأسنان","title_en":"Night guards & bruxism","desc_fr":"Gouttières de protection pour les dents serrées ou grinçantes, notamment la nuit.","desc_ar":"واقيات لحماية الأسنان من الصرير أو الضغط، خاصة أثناء النوم.","desc_en":"Protective guards for clenched or grinding teeth, especially at night.","sort_order":18,"is_active":false},{"id":19,"slug":"aligneurs","icon":"smile","title_fr":"Orthodontie invisible (aligneurs)","title_ar":"التقويم الشفاف (الألاينر)","title_en":"Clear aligners","desc_fr":"Aligneurs transparents pour corriger l’alignement des dents, selon les cas.","desc_ar":"تقويم شفاف لتصحيح اصطفاف الأسنان حسب كل حالة.","desc_en":"Transparent aligners to correct tooth alignment, depending on the case.","sort_order":19,"is_active":false}],"reviews":[{"id":1,"author":null,"rating":5,"excerpt":"the best one","source":"Google","sort_order":1},{"id":2,"author":null,"rating":5,"excerpt":"professional work","source":"Google","sort_order":2},{"id":3,"author":null,"rating":5,"excerpt":"clean work","source":"Google","sort_order":3}],"gallery":[{"id":1,"slot_key":"facade","title_fr":"Façade du cabinet","title_ar":"واجهة العيادة","title_en":"Clinic front","image_url":null,"sort_order":1},{"id":2,"slot_key":"waiting","title_fr":"Salle d’attente","title_ar":"قاعة الانتظار","title_en":"Waiting room","image_url":null,"sort_order":2},{"id":3,"slot_key":"treatment","title_fr":"Salle de soins","title_ar":"غرفة العلاج","title_en":"Treatment room","image_url":null,"sort_order":3},{"id":4,"slot_key":"equipment","title_fr":"Équipement & radiologie","title_ar":"التجهيزات والأشعة","title_en":"Equipment & X-ray","image_url":null,"sort_order":4},{"id":5,"slot_key":"sterilization","title_fr":"Espace de stérilisation","title_ar":"مساحة التعقيم","title_en":"Sterilisation area","image_url":null,"sort_order":5},{"id":6,"slot_key":"team","title_fr":"Équipe du cabinet","title_ar":"فريق العيادة","title_en":"Clinic team","image_url":null,"sort_order":6}],"hours":[{"id":1,"day_key":"sunday","label_fr":"Dimanche","label_ar":"الأحد","label_en":"Sunday","opens":"08:00","closes":null,"is_closed":false,"sort_order":1},{"id":2,"day_key":"monday","label_fr":"Lundi","label_ar":"الاثنين","label_en":"Monday","opens":null,"closes":null,"is_closed":false,"sort_order":2},{"id":3,"day_key":"tuesday","label_fr":"Mardi","label_ar":"الثلاثاء","label_en":"Tuesday","opens":null,"closes":null,"is_closed":false,"sort_order":3},{"id":4,"day_key":"wednesday","label_fr":"Mercredi","label_ar":"الأربعاء","label_en":"Wednesday","opens":null,"closes":null,"is_closed":false,"sort_order":4},{"id":5,"day_key":"thursday","label_fr":"Jeudi","label_ar":"الخميس","label_en":"Thursday","opens":null,"closes":null,"is_closed":false,"sort_order":5},{"id":6,"day_key":"friday","label_fr":"Vendredi","label_ar":"الجمعة","label_en":"Friday","opens":null,"closes":null,"is_closed":false,"sort_order":6},{"id":7,"day_key":"saturday","label_fr":"Samedi","label_ar":"السبت","label_en":"Saturday","opens":null,"closes":null,"is_closed":false,"sort_order":7}],"faqs":[{"id":1,"question_fr":"Où se trouve le cabinet ?","question_ar":"أين تقع العيادة؟","question_en":"Where is the clinic?","answer_fr":"Le cabinet se trouve aux allées du 20 août 1955, Skikda 21000 (Plus code : VW96+MC Skikda). Le bouton « Itinéraire » ouvre directement la localisation dans Google Maps.","answer_ar":"تقع العيادة في ألاي دو 20 أوت 1955، سكيكدة 21000 (الرمز الإضافي: VW96+MC سكيكدة). زر «الاتجاهات» يفتح الموقع مباشرة في خرائط Google.","answer_en":"The clinic is located on Les allées du 20 août 1955, Skikda 21000 (Plus code: VW96+MC Skikda). The “Directions” button opens the location directly in Google Maps.","sort_order":1,"is_active":true},{"id":2,"question_fr":"Comment prendre rendez-vous ?","question_ar":"كيف أحجز موعدًا؟","question_en":"How do I book an appointment?","answer_fr":"Remplissez le formulaire de rendez-vous : votre demande s’ouvre dans WhatsApp, prête à envoyer au 0558 12 15 56. Vous pouvez aussi nous écrire sur WhatsApp ou appeler le cabinet. Le rendez-vous est confirmé par le cabinet.","answer_ar":"املأ نموذج الموعد: تُفتح رسالتك في واتساب جاهزة للإرسال إلى 0558 12 15 56. يمكنك أيضًا مراسلتنا على واتساب أو الاتصال بالعيادة. تؤكّد العيادة الموعد.","answer_en":"Fill in the appointment form: your request opens in WhatsApp, ready to send to 0558 12 15 56. You can also message us on WhatsApp or call the clinic. The appointment is confirmed by the clinic.","sort_order":2,"is_active":true},{"id":3,"question_fr":"Quels sont les horaires d’ouverture ?","question_ar":"ما هي أوقات العمل؟","question_en":"What are the opening hours?","answer_fr":"Le cabinet ouvre le dimanche à partir de 8h00. Les horaires des autres jours sont en cours de confirmation : appelez le 0558 12 15 56 pour connaître les disponibilités.","answer_ar":"تفتح العيادة يوم الأحد ابتداءً من الساعة 8:00 صباحًا. أوقات الأيام الأخرى قيد التأكيد: اتصل على 0558 12 15 56 لمعرفة المواعيد المتاحة.","answer_en":"The clinic opens on Sunday from 8:00 AM. Opening hours for the other days are being confirmed: call 0558 12 15 56 to check availability.","sort_order":3,"is_active":true},{"id":4,"question_fr":"Le cabinet reçoit-il les enfants ?","question_ar":"هل تستقبل العيادة الأطفال؟","question_en":"Does the clinic treat children?","answer_fr":"Oui. La pédodontie fait partie des soins proposés : les enfants sont reçus avec des explications adaptées à leur âge.","answer_ar":"نعم. طب أسنان الأطفال ضمن الخدمات المتوفرة: يُستقبل الأطفال بشرح مناسب لسنّهم.","answer_en":"Yes. Children’s dentistry is one of the services offered: children are welcomed with explanations suited to their age.","sort_order":4,"is_active":true},{"id":5,"question_fr":"Que faire en cas de douleur dentaire aiguë ?","question_ar":"ماذا أفعل في حالة ألم أسنان حاد؟","question_en":"What should I do in case of severe toothache?","answer_fr":"Appelez le cabinet au 0558 12 15 56 dès que possible : nous vous conseillerons et vous orienterons vers le créneau le plus adapté. En dehors des heures d’ouverture, adressez-vous aux urgences médicales les plus proches.","answer_ar":"اتصل بالعيادة على 0558 12 15 56 في أقرب وقت: سنقدم لك النصيحة ونوجهك إلى أقرب موعد مناسب. خارج أوقات العمل، توجّه إلى أقرب مصلحة للمستعجلات الطبية.","answer_en":"Call the clinic on 0558 12 15 56 as soon as possible: we will advise you and direct you to the most suitable slot. Outside opening hours, go to the nearest medical emergency department.","sort_order":5,"is_active":true},{"id":6,"question_fr":"Quels soins sont proposés au cabinet ?","question_ar":"ما هي العلاجات المتوفرة في العيادة؟","question_en":"Which treatments are offered at the clinic?","answer_fr":"Le cabinet propose la consultation, le détartrage, les soins et la dévitalisation, l’extraction, les prothèses, les implants, le blanchiment, l’orthodontie, la pédodontie et les urgences dentaires. D’autres prestations (parodontologie, facettes, radiographie, chirurgie buccale…) sont listées « à confirmer » : contactez le cabinet pour vérifier leur disponibilité.","answer_ar":"تقدّم العيادة الاستشارة، تنظيف الجير، العلاجات وعلاج العصب، قلع الأسنان، التركيبات، زراعة الأسنان، التبييض، تقويم الأسنان، طب أسنان الأطفال وحالات الأسنان المستعجلة. هناك علاجات أخرى (علاج اللثة، الفينير، الأشعة، جراحة الفم…) مذكورة «قيد التأكيد»: تواصل مع العيادة للتحقق من توفرها.","answer_en":"The clinic offers consultation, scaling and cleaning, fillings and root canals, extraction, prosthetics, implants, whitening, orthodontics, children’s dentistry and dental emergencies. Other treatments (gum care, veneers, X-rays, oral surgery…) are listed as “to be confirmed”: contact the clinic to check availability.","sort_order":6,"is_active":true},{"id":7,"question_fr":"Faut-il prendre rendez-vous pour une consultation ?","question_ar":"هل يجب حجز موعد للاستشارة؟","question_en":"Do I need an appointment for a consultation?","answer_fr":"Oui, la consultation se fait sur rendez-vous afin de limiter l’attente. Appelez le cabinet ou écrivez sur WhatsApp pour fixer un créneau.","answer_ar":"نعم، الاستشارة تتم بموعد مسبق لتقليل الانتظار. اتصل بالعيادة أو راسلنا على واتساب لتحديد موعد.","answer_en":"Yes, consultations are by appointment to keep waiting times short. Call the clinic or message us on WhatsApp to book a slot.","sort_order":7,"is_active":true},{"id":8,"question_fr":"Quels moyens de paiement sont acceptés ?","question_ar":"ما هي وسائل الدفع المقبولة؟","question_en":"Which payment methods are accepted?","answer_fr":"Cette information sera confirmée prochainement. Contactez le cabinet au 0558 12 15 56 pour connaître les modalités de paiement et de conventionnement.","answer_ar":"سيتم تأكيد هذه المعلومة قريبًا. اتصل بالعيادة على 0558 12 15 56 لمعرفة طرق الدفع والتغطية.","answer_en":"This information will be confirmed shortly. Contact the clinic on 0558 12 15 56 to find out about payment and insurance arrangements.","sort_order":8,"is_active":true}]};
  var I18N = {"fr":{"brand.top":"Cabinet dentaire","brand.main":"Bouzemi Seif Eddine","brand.full":"Cabinet dentaire Bouzemi Seif Eddine","nav.services":"Services","nav.about":"Le cabinet","nav.gallery":"Galerie","nav.reviews":"Avis","nav.hours":"Horaires","nav.faq":"FAQ","nav.contact":"Contact","nav.home":"Accueil","nav.book":"Rendez-vous","nav.menu":"Ouvrir le menu","nav.closeMenu":"Fermer le menu","nav.language":"Changer de langue","common.call":"Appeler","common.callNow":"Appeler le cabinet","common.whatsapp":"WhatsApp","common.book":"Prendre rendez-vous","common.directions":"Itinéraire","common.seeAllReviews":"Voir tous les avis sur Google","common.address":"Adresse","common.plusCode":"Plus code","common.phone":"Téléphone","common.loading":"Chargement du cabinet…","common.errorTitle":"Impossible de charger les informations du cabinet","common.errorText":"Vérifiez votre connexion puis réessayez.","common.retry":"Réessayer","common.photoComingSoon":"Photo à venir","common.linkToAdd":"Lien à ajouter","common.placeholder":"À compléter","common.required":"Champ obligatoire","common.optional":"optionnel","common.today":"Aujourd’hui","common.closed":"Fermé","common.backHome":"Retour au site","hero.eyebrow":"Cabinet dentaire · Skikda","hero.titleTop":"Cabinet dentaire","hero.titleMain":"Bouzemi Seif Eddine","hero.tagline":"Des soins dentaires attentifs pour toute la famille, au cœur de Skikda.","hero.lead":"Consultation, soins, prothèses, implants et orthodontie : le Dr Bouzemi Seif Eddine vous reçoit aux allées du 20 août 1955. Rendez-vous simple par téléphone ou WhatsApp.","hero.imageAlt":"Patiente souriante, sourire naturel et lumineux","hero.ratingReviews":"{count} avis Google","hero.openChip":"Dimanche dès 8h00","trust.1.title":"Pour toute la famille","trust.1.text":"Adultes et enfants, de la prévention aux soins complets.","trust.2.title":"Soins complets","trust.2.text":"Consultation, soins, prothèses, implants et orthodontie.","trust.3.title":"Urgences dentaires","trust.3.text":"Douleur aiguë ? Appelez le cabinet dès que possible.","trust.4.title":"Au centre de Skikda","trust.4.text":"Les allées du 20 août 1955, Skikda 21000.","services.eyebrow":"Nos soins","services.title":"Des soins dentaires complets, à chaque étape","services.subtitle":"Du contrôle de routine aux traitements plus spécialisés : découvrez les soins proposés au cabinet et les prestations encore à confirmer.","services.book":"Prendre rendez-vous","services.note":"Chaque traitement débute par un examen et une explication claire des options.","services.confirmedLabel":"Prestations proposées au cabinet","services.confirmedCount":"{count} services","services.pendingEyebrow":"À confirmer","services.pendingTitle":"Autres soins dentaires","services.pendingSubtitle":"Ces prestations sont courantes en dentisterie, mais leur disponibilité au cabinet n’est pas encore confirmée. Contactez-nous pour vérifier avant de prendre rendez-vous.","services.pendingBadge":"À confirmer","services.pendingCta":"Vérifier la disponibilité","about.eyebrow":"Le cabinet","about.title":"Un cabinet à taille humaine, au cœur de Skikda","about.p1":"Situé aux allées du 20 août 1955, le cabinet dentaire Bouzemi Seif Eddine accueille adultes et enfants pour des soins dentaires complets : prévention, soins conservateurs, prothèses, implants, orthodontie et esthétique du sourire.","about.p2":"Le cabinet privilégie l’écoute, la clarté des explications et des soins réalisés en douceur, dans un environnement propre et rassurant.","about.doctorRole":"Dentiste · Skikda","about.photoPlaceholder":"Photo du Dr Bouzemi Seif Eddine","about.photoHint":"Portrait à ajouter par le cabinet","about.credTitle":"Informations à compléter","about.cred1":"Diplôme, université et années d’expérience","about.cred2":"Formations et sociétés savantes","about.cred3":"Équipe et équipements du cabinet","about.credNote":"Ces informations seront ajoutées par le cabinet.","case.eyebrow":"Cas clinique","case.title":"Un cas réel, en images","case.subtitle":"Photographies avant / après publiées par le cabinet.","case.before":"Avant","case.after":"Après","case.treatment":"Traitement réalisé","case.treatmentValue":"À préciser par le cabinet","case.duration":"Durée du traitement","case.durationValue":"À préciser par le cabinet","case.note":"Chaque cas est unique : les résultats varient d’un patient à l’autre.","case.imagesAltBefore":"Cas clinique, vue avant le traitement","case.imagesAltAfter":"Cas clinique, vue après le traitement","gallery.eyebrow":"Galerie","gallery.title":"Découvrir le cabinet","gallery.subtitle":"Les photos réelles du cabinet seront ajoutées prochainement.","gallery.placeholderHint":"Photo du cabinet à ajouter","reviews.eyebrow":"Avis des patients","reviews.title":"Ils nous font confiance","reviews.subtitle":"Note et extraits d’avis publiés sur Google.","reviews.count":"{rating} ({count} avis Google)","reviews.source":"Avis Google","reviews.note":"Extraits d’avis Google publiés par des patients du cabinet.","hours.eyebrow":"Horaires","hours.title":"Horaires d’ouverture","hours.subtitle":"Le cabinet ouvre le dimanche dès 8h00. Les horaires des autres jours seront confirmés prochainement.","hours.sundayChip":"Ouvert le dimanche dès 8h00","hours.closing":"fermeture à confirmer","hours.toConfirm":"Horaires à confirmer","hours.note":"Pour connaître les disponibilités du jour, appelez le cabinet au {phone}.","emergency.eyebrow":"Urgence dentaire","emergency.title":"Mal aux dents ? N’attendez pas.","emergency.text":"Douleur intense, dent cassée ou gonflement : appelez le cabinet au {phone}. Nous vous conseillerons et vous orienterons vers le créneau le plus adapté.","emergency.call":"Appeler maintenant","emergency.tip1":"Rincez la bouche à l’eau tiède.","emergency.tip2":"Évitez le chaud et le froid sur la zone douloureuse.","emergency.tip3":"En cas de gonflement, appliquez une poche froide.","emergency.tip4":"En dehors des horaires, adressez-vous aux urgences médicales les plus proches.","emergency.note":"Ces conseils ne remplacent pas un avis médical.","appointment.eyebrow":"Rendez-vous","appointment.title":"Prendre rendez-vous","appointment.subtitle":"Remplissez le formulaire : votre demande s’ouvre dans WhatsApp, prête à envoyer au cabinet. Vous pouvez aussi appeler directement.","appointment.name":"Nom complet","appointment.namePh":"Votre nom et prénom","appointment.phone":"Téléphone","appointment.phonePh":"05 XX XX XX XX","appointment.service":"Service souhaité","appointment.servicePh":"Choisissez un service","appointment.groupConfirmed":"Services du cabinet","appointment.groupPending":"À confirmer avec le cabinet","appointment.other":"Autre / Je ne sais pas","appointment.date":"Date souhaitée","appointment.time":"Heure souhaitée","appointment.message":"Message","appointment.messagePh":"Précisez brièvement votre demande (douleur, dent concernée…)","appointment.submit":"Envoyer sur WhatsApp","appointment.sending":"Envoi en cours…","appointment.privacy":"Votre demande est envoyée au {phone}. Le rendez-vous est confirmé par le cabinet.","appointment.errName":"Indiquez votre nom complet.","appointment.errPhone":"Numéro invalide. Exemple : 0558 12 15 56.","appointment.errService":"Choisissez un service.","appointment.errDate":"Choisissez une date.","appointment.errDatePast":"La date doit être aujourd’hui ou plus tard.","appointment.errTime":"Choisissez une heure.","appointment.errSubmit":"La demande n’a pas pu être enregistrée, mais vous pouvez tout de même envoyer votre message sur WhatsApp.","appointment.successTitle":"Votre demande est prête","appointment.successText":"WhatsApp s’est ouvert avec votre message. Envoyez-le pour finaliser votre demande : le cabinet vous confirmera le créneau.","appointment.successRef":"Référence de la demande : #{id}","appointment.openWhatsApp":"Ouvrir WhatsApp","appointment.newRequest":"Nouvelle demande","appointment.asideTitle":"Vous préférez parler à quelqu’un ?","appointment.asideText":"Le cabinet répond par téléphone et sur WhatsApp pendant les heures d’ouverture.","appointment.asideWhatsApp":"Écrire sur WhatsApp","appointment.asideHours":"Horaires","appointment.asideAddress":"Adresse","appointment.hoursSummary":"Dimanche dès 8h00 · autres jours à confirmer","appointment.waGreeting":"Bonjour, je souhaite des informations sur le cabinet dentaire Bouzemi Seif Eddine.","appointment.msgIntro":"Bonjour, je souhaite prendre rendez-vous au cabinet dentaire Bouzemi Seif Eddine.","appointment.msgName":"Nom","appointment.msgPhone":"Téléphone","appointment.msgService":"Service","appointment.msgDate":"Date souhaitée","appointment.msgTime":"Heure souhaitée","appointment.msgNote":"Message","appointment.msgThanks":"Merci.","faq.eyebrow":"Questions fréquentes","faq.title":"Vous avez une question ?","faq.subtitle":"Les réponses aux questions les plus courantes. Pour toute autre demande, appelez le cabinet.","map.eyebrow":"Nous trouver","map.title":"Le cabinet à Skikda","map.subtitle":"Les allées du 20 août 1955, Skikda 21000, Algérie.","map.plusCode":"Plus code : {code}","map.openMaps":"Ouvrir dans Google Maps","map.iframeTitle":"Carte Google Maps du cabinet dentaire Bouzemi Seif Eddine, Skikda","footer.tagline":"Cabinet dentaire à Skikda : soins pour toute la famille, prothèses, implants, orthodontie et esthétique du sourire.","footer.links":"Navigation","footer.services":"Soins","footer.contact":"Contact","footer.hours":"Horaires","footer.follow":"Suivez le cabinet","footer.rights":"Tous droits réservés.","footer.admin":"Espace cabinet","footer.staticPreview":"Aperçu de la version statique","footer.staticDownload":"Télécharger le site (ZIP)","footer.facebook":"Facebook","footer.instagram":"Instagram","footer.linkPending":"Lien à ajouter","footer.sunday":"Dimanche : dès 8h00","footer.otherDays":"Autres jours : à confirmer","footer.legalNote":"Les informations médicales présentées sur ce site sont générales et ne remplacent pas une consultation.","fab.label":"Discuter sur WhatsApp","fab.tooltip":"Écrire sur WhatsApp"},"ar":{"brand.top":"عيادة أسنان","brand.main":"بوزمي سيف الدين","brand.full":"عيادة أسنان بوزمي سيف الدين","nav.services":"الخدمات","nav.about":"العيادة","nav.gallery":"الصور","nav.reviews":"التقييمات","nav.hours":"أوقات العمل","nav.faq":"أسئلة شائعة","nav.contact":"اتصل بنا","nav.home":"الرئيسية","nav.book":"موعد","nav.menu":"فتح القائمة","nav.closeMenu":"إغلاق القائمة","nav.language":"تغيير اللغة","common.call":"اتصل","common.callNow":"اتصل بالعيادة","common.whatsapp":"واتساب","common.book":"احجز موعدًا","common.directions":"الاتجاهات","common.seeAllReviews":"شاهد جميع التقييمات على Google","common.address":"العنوان","common.plusCode":"الرمز الإضافي","common.phone":"الهاتف","common.loading":"جارٍ تحميل معلومات العيادة…","common.errorTitle":"تعذّر تحميل معلومات العيادة","common.errorText":"تحقق من اتصالك بالإنترنت ثم أعد المحاولة.","common.retry":"إعادة المحاولة","common.photoComingSoon":"صورة قريبًا","common.linkToAdd":"رابط يُضاف لاحقًا","common.placeholder":"للإكمال","common.required":"حقل مطلوب","common.optional":"اختياري","common.today":"اليوم","common.closed":"مغلق","common.backHome":"العودة إلى الموقع","hero.eyebrow":"عيادة أسنان · سكيكدة","hero.titleTop":"عيادة أسنان","hero.titleMain":"بوزمي سيف الدين","hero.tagline":"رعاية أسنان متأنية لكل أفراد العائلة، في قلب مدينة سكيكدة.","hero.lead":"استشارة، علاجات، تركيبات، زراعة وتقويم الأسنان: يستقبلكم الدكتور بوزمي سيف الدين في ألاي دو 20 أوت 1955. احجز موعدك بسهولة عبر الهاتف أو واتساب.","hero.imageAlt":"مريضة تبتسم بابتسامة طبيعية ومشرقة","hero.ratingReviews":"{count} تقييمًا على Google","hero.openChip":"الأحد من 8:00 صباحًا","trust.1.title":"لكل أفراد العائلة","trust.1.text":"البالغون والأطفال، من الوقاية إلى العلاجات الشاملة.","trust.2.title":"علاجات شاملة","trust.2.text":"استشارة، علاجات، تركيبات، زراعة وتقويم الأسنان.","trust.3.title":"حالات الألم الحادة","trust.3.text":"ألم شديد؟ اتصل بالعيادة في أقرب وقت ممكن.","trust.4.title":"في وسط سكيكدة","trust.4.text":"ألاي دو 20 أوت 1955، سكيكدة 21000.","services.eyebrow":"خدماتنا","services.title":"علاجات أسنان شاملة في كل مرحلة","services.subtitle":"من الفحص الدوري إلى العلاجات الأكثر تخصصًا: اكتشف الخدمات المقدَّمة في العيادة والعلاجات التي ما زالت قيد التأكيد.","services.book":"احجز موعدًا","services.note":"يبدأ كل علاج بفحص شامل وشرح واضح للخيارات المتاحة.","services.confirmedLabel":"خدمات مقدَّمة في العيادة","services.confirmedCount":"{count} خدمات","services.pendingEyebrow":"قيد التأكيد","services.pendingTitle":"علاجات أسنان أخرى","services.pendingSubtitle":"هذه العلاجات شائعة في طب الأسنان، لكن توفّرها في العيادة لم يُؤكَّد بعد. تواصل معنا للتحقق قبل حجز الموعد.","services.pendingBadge":"قيد التأكيد","services.pendingCta":"تحقق من التوفر","about.eyebrow":"العيادة","about.title":"عيادة بحجم إنساني في قلب سكيكدة","about.p1":"تقع عيادة أسنان بوزمي سيف الدين في ألاي دو 20 أوت 1955، وتستقبل البالغين والأطفال لعلاجات أسنان شاملة: الوقاية، العلاجات المحافظة، التركيبات، الزراعة، تقويم الأسنان وجمال الابتسامة.","about.p2":"تولي العيادة أهمية للإصغاء، ووضوح الشرح والعلاج اللطيف، في محيط نظيف ومطمئن.","about.doctorRole":"طبيب أسنان · سكيكدة","about.photoPlaceholder":"صورة الدكتور بوزمي سيف الدين","about.photoHint":"صورة شخصية تُضاف من طرف العيادة","about.credTitle":"معلومات للإكمال","about.cred1":"الشهادة، الجامعة وسنوات الخبرة","about.cred2":"التكوينات والجمعيات العلمية","about.cred3":"الفريق والتجهيزات الطبية","about.credNote":"ستُضاف هذه المعلومات من طرف العيادة.","case.eyebrow":"حالة سريرية","case.title":"حالة حقيقية بالصور","case.subtitle":"صور قبل / بعد نشرتها العيادة.","case.before":"قبل","case.after":"بعد","case.treatment":"العلاج المنجز","case.treatmentValue":"تُحدِّده العيادة","case.duration":"مدة العلاج","case.durationValue":"تُحدِّدها العيادة","case.note":"كل حالة فريدة: النتائج تختلف من مريض لآخر.","case.imagesAltBefore":"حالة سريرية، صورة قبل العلاج","case.imagesAltAfter":"حالة سريرية، صورة بعد العلاج","gallery.eyebrow":"معرض الصور","gallery.title":"تعرّف على العيادة","gallery.subtitle":"ستُضاف الصور الحقيقية للعيادة قريبًا.","gallery.placeholderHint":"صورة العيادة تُضاف لاحقًا","reviews.eyebrow":"آراء المرضى","reviews.title":"يثقون بنا","reviews.subtitle":"التقييم ومقتطفات من الآراء المنشورة على Google.","reviews.count":"{rating} ({count} تقييمًا على Google)","reviews.source":"تقييم Google","reviews.note":"مقتطفات من تقييمات Google كتبها مرضى العيادة.","hours.eyebrow":"أوقات العمل","hours.title":"أوقات فتح العيادة","hours.subtitle":"تفتح العيادة يوم الأحد من الساعة 8:00 صباحًا. سيتم تأكيد أوقات الأيام الأخرى قريبًا.","hours.sundayChip":"مفتوح يوم الأحد من 8:00 صباحًا","hours.closing":"الإغلاق يُحدَّد لاحقًا","hours.toConfirm":"الأوقات تُحدَّد لاحقًا","hours.note":"لمعرفة المواعيد المتاحة اليوم، اتصل بالعيادة على {phone}.","emergency.eyebrow":"حالة مستعجلة","emergency.title":"ألم في الأسنان؟ لا تنتظر.","emergency.text":"ألم شديد، سن مكسور أو تورم: اتصل بالعيادة على {phone}. سنقدم لك النصيحة ونوجهك إلى أقرب موعد مناسب.","emergency.call":"اتصل الآن","emergency.tip1":"اشطف فمك بالماء الفاتر.","emergency.tip2":"تجنّب الساخن والبارد على المنطقة المؤلمة.","emergency.tip3":"في حالة التورم، ضع كمادة باردة.","emergency.tip4":"خارج أوقات العمل، توجّه إلى أقرب مصلحة للمستعجلات الطبية.","emergency.note":"هذه النصائح لا تعوّض استشارة الطبيب.","appointment.eyebrow":"الموعد","appointment.title":"احجز موعدًا","appointment.subtitle":"املأ النموذج: تُفتح رسالتك في واتساب جاهزة للإرسال إلى العيادة. يمكنك أيضًا الاتصال مباشرة.","appointment.name":"الاسم الكامل","appointment.namePh":"اسمك ولقبك","appointment.phone":"الهاتف","appointment.phonePh":"05 XX XX XX XX","appointment.service":"الخدمة المطلوبة","appointment.servicePh":"اختر خدمة","appointment.groupConfirmed":"خدمات العيادة","appointment.groupPending":"تُؤكَّد مع العيادة","appointment.other":"أخرى / لا أعرف","appointment.date":"التاريخ المطلوب","appointment.time":"الوقت المطلوب","appointment.message":"رسالة","appointment.messagePh":"اشرح طلبك باختصار (ألم، السن المعني…)","appointment.submit":"أرسل عبر واتساب","appointment.sending":"جارٍ الإرسال…","appointment.privacy":"تُرسل طلبك إلى {phone}. تؤكّد العيادة الموعد.","appointment.errName":"أدخل اسمك الكامل.","appointment.errPhone":"رقم غير صالح. مثال: 0558 12 15 56.","appointment.errService":"اختر خدمة.","appointment.errDate":"اختر تاريخًا.","appointment.errDatePast":"يجب أن يكون التاريخ اليوم أو بعده.","appointment.errTime":"اختر وقتًا.","appointment.errSubmit":"تعذّر تسجيل الطلب، لكن يمكنك إرسال رسالتك عبر واتساب.","appointment.successTitle":"طلبك جاهز","appointment.successText":"تم فتح واتساب برسالتك. أرسلها لإتمام طلبك، وستؤكد العيادة الموعد.","appointment.successRef":"مرجع الطلب: #{id}","appointment.openWhatsApp":"افتح واتساب","appointment.newRequest":"طلب جديد","appointment.asideTitle":"تفضّل التحدث مع شخص؟","appointment.asideText":"تجيب العيادة عبر الهاتف وواتساب خلال أوقات العمل.","appointment.asideWhatsApp":"راسلنا على واتساب","appointment.asideHours":"أوقات العمل","appointment.asideAddress":"العنوان","appointment.hoursSummary":"الأحد من 8:00 صباحًا · الأيام الأخرى تُحدَّد لاحقًا","appointment.waGreeting":"مرحبًا، أريد معلومات عن عيادة أسنان بوزمي سيف الدين.","appointment.msgIntro":"مرحبًا، أريد حجز موعد في عيادة أسنان بوزمي سيف الدين.","appointment.msgName":"الاسم","appointment.msgPhone":"الهاتف","appointment.msgService":"الخدمة","appointment.msgDate":"التاريخ المطلوب","appointment.msgTime":"الوقت المطلوب","appointment.msgNote":"ملاحظة","appointment.msgThanks":"شكرًا.","faq.eyebrow":"أسئلة شائعة","faq.title":"لديك سؤال؟","faq.subtitle":"إجابات عن الأسئلة الأكثر شيوعًا. لأي استفسار آخر، اتصل بالعيادة.","map.eyebrow":"موقعنا","map.title":"العيادة في سكيكدة","map.subtitle":"ألاي دو 20 أوت 1955، سكيكدة 21000، الجزائر.","map.plusCode":"الرمز الإضافي: {code}","map.openMaps":"افتح في خرائط Google","map.iframeTitle":"خريطة Google Maps لعيادة أسنان بوزمي سيف الدين، سكيكدة","footer.tagline":"عيادة أسنان في سكيكدة: علاجات لكل أفراد العائلة، تركيبات، زراعة، تقويم وجمال الابتسامة.","footer.links":"التنقل","footer.services":"العلاجات","footer.contact":"اتصل بنا","footer.hours":"أوقات العمل","footer.follow":"تابع العيادة","footer.rights":"جميع الحقوق محفوظة.","footer.admin":"فضاء العيادة","footer.staticPreview":"معاينة النسخة الثابتة","footer.staticDownload":"تحميل الموقع (ZIP)","footer.facebook":"فيسبوك","footer.instagram":"إنستغرام","footer.linkPending":"رابط يُضاف لاحقًا","footer.sunday":"الأحد: من 8:00 صباحًا","footer.otherDays":"الأيام الأخرى: تُحدَّد لاحقًا","footer.legalNote":"المعلومات الطبية المعروضة في هذا الموقع عامة ولا تعوّض الاستشارة الطبية.","fab.label":"تحدث عبر واتساب","fab.tooltip":"راسلنا على واتساب"},"en":{"brand.top":"Dental clinic","brand.main":"Bouzemi Seif Eddine","brand.full":"Bouzemi Seif Eddine Dental Clinic","nav.services":"Services","nav.about":"The clinic","nav.gallery":"Gallery","nav.reviews":"Reviews","nav.hours":"Hours","nav.faq":"FAQ","nav.contact":"Contact","nav.home":"Home","nav.book":"Book","nav.menu":"Open menu","nav.closeMenu":"Close menu","nav.language":"Change language","common.call":"Call","common.callNow":"Call the clinic","common.whatsapp":"WhatsApp","common.book":"Book an appointment","common.directions":"Directions","common.seeAllReviews":"See all reviews on Google","common.address":"Address","common.plusCode":"Plus code","common.phone":"Phone","common.loading":"Loading the clinic…","common.errorTitle":"Unable to load the clinic information","common.errorText":"Please check your connection and try again.","common.retry":"Try again","common.photoComingSoon":"Photo coming soon","common.linkToAdd":"Link to add","common.placeholder":"To be completed","common.required":"Required field","common.optional":"optional","common.today":"Today","common.closed":"Closed","common.backHome":"Back to the website","hero.eyebrow":"Dental clinic · Skikda","hero.titleTop":"Dental clinic","hero.titleMain":"Bouzemi Seif Eddine","hero.tagline":"Attentive dental care for the whole family, in the heart of Skikda.","hero.lead":"Consultation, fillings, prosthetics, implants and orthodontics: Dr Bouzemi Seif Eddine welcomes you on Les allées du 20 août 1955. Booking is simple by phone or WhatsApp.","hero.imageAlt":"Smiling patient with a natural, bright smile","hero.ratingReviews":"{count} Google reviews","hero.openChip":"Sunday from 8:00 AM","trust.1.title":"For the whole family","trust.1.text":"Adults and children, from prevention to complete care.","trust.2.title":"Complete care","trust.2.text":"Consultation, fillings, prosthetics, implants and orthodontics.","trust.3.title":"Dental emergencies","trust.3.text":"Severe pain? Call the clinic as soon as possible.","trust.4.title":"Central Skikda","trust.4.text":"Les allées du 20 août 1955, Skikda 21000.","services.eyebrow":"Our care","services.title":"Complete dental care, at every stage","services.subtitle":"From routine check-ups to more specialised treatments: discover the care offered at the clinic and the treatments still to be confirmed.","services.book":"Book an appointment","services.note":"Every treatment starts with an examination and a clear explanation of the options.","services.confirmedLabel":"Treatments offered at the clinic","services.confirmedCount":"{count} treatments","services.pendingEyebrow":"To be confirmed","services.pendingTitle":"Other dental treatments","services.pendingSubtitle":"These treatments are common in dentistry, but their availability at the clinic has not been confirmed yet. Contact us to check before booking.","services.pendingBadge":"To be confirmed","services.pendingCta":"Check availability","about.eyebrow":"The clinic","about.title":"A human-sized clinic in the heart of Skikda","about.p1":"Located on Les allées du 20 août 1955, Bouzemi Seif Eddine Dental Clinic welcomes adults and children for comprehensive dental care: prevention, restorative treatments, prosthetics, implants, orthodontics and smile aesthetics.","about.p2":"The clinic values listening, clear explanations and gentle treatment in a clean, reassuring environment.","about.doctorRole":"Dentist · Skikda","about.photoPlaceholder":"Photo of Dr Bouzemi Seif Eddine","about.photoHint":"Portrait to be added by the clinic","about.credTitle":"Information to be completed","about.cred1":"Degree, university and years of experience","about.cred2":"Training and professional societies","about.cred3":"Clinic team and equipment","about.credNote":"This information will be added by the clinic.","case.eyebrow":"Clinical case","case.title":"A real case, in pictures","case.subtitle":"Before / after photographs published by the clinic.","case.before":"Before","case.after":"After","case.treatment":"Treatment performed","case.treatmentValue":"To be specified by the clinic","case.duration":"Treatment duration","case.durationValue":"To be specified by the clinic","case.note":"Every case is unique: results vary from one patient to another.","case.imagesAltBefore":"Clinical case, view before treatment","case.imagesAltAfter":"Clinical case, view after treatment","gallery.eyebrow":"Gallery","gallery.title":"Discover the clinic","gallery.subtitle":"Real photos of the clinic will be added soon.","gallery.placeholderHint":"Clinic photo to be added","reviews.eyebrow":"Patient reviews","reviews.title":"They trust us","reviews.subtitle":"Rating and excerpts from reviews published on Google.","reviews.count":"{rating} ({count} Google reviews)","reviews.source":"Google review","reviews.note":"Excerpts from Google reviews published by patients of the clinic.","hours.eyebrow":"Hours","hours.title":"Opening hours","hours.subtitle":"The clinic opens on Sunday from 8:00 AM. Opening hours for the other days will be confirmed soon.","hours.sundayChip":"Open Sunday from 8:00 AM","hours.closing":"closing time to confirm","hours.toConfirm":"Hours to be confirmed","hours.note":"To check today’s availability, call the clinic on {phone}.","emergency.eyebrow":"Dental emergency","emergency.title":"Toothache? Don’t wait.","emergency.text":"Severe pain, a broken tooth or swelling: call the clinic on {phone}. We will advise you and direct you to the most suitable slot.","emergency.call":"Call now","emergency.tip1":"Rinse your mouth with lukewarm water.","emergency.tip2":"Avoid hot and cold food or drinks on the painful area.","emergency.tip3":"If there is swelling, apply a cold pack.","emergency.tip4":"Outside opening hours, go to the nearest medical emergency department.","emergency.note":"This advice does not replace a medical opinion.","appointment.eyebrow":"Appointment","appointment.title":"Book an appointment","appointment.subtitle":"Fill in the form: your request opens in WhatsApp, ready to send to the clinic. You can also call directly.","appointment.name":"Full name","appointment.namePh":"Your first and last name","appointment.phone":"Phone","appointment.phonePh":"05 XX XX XX XX","appointment.service":"Service needed","appointment.servicePh":"Choose a service","appointment.groupConfirmed":"Clinic services","appointment.groupPending":"To confirm with the clinic","appointment.other":"Other / I don’t know","appointment.date":"Preferred date","appointment.time":"Preferred time","appointment.message":"Message","appointment.messagePh":"Briefly describe your request (pain, tooth concerned…)","appointment.submit":"Send on WhatsApp","appointment.sending":"Sending…","appointment.privacy":"Your request is sent to {phone}. The appointment is confirmed by the clinic.","appointment.errName":"Please enter your full name.","appointment.errPhone":"Invalid number. Example: 0558 12 15 56.","appointment.errService":"Please choose a service.","appointment.errDate":"Please choose a date.","appointment.errDatePast":"The date must be today or later.","appointment.errTime":"Please choose a time.","appointment.errSubmit":"The request could not be saved, but you can still send your message on WhatsApp.","appointment.successTitle":"Your request is ready","appointment.successText":"WhatsApp opened with your message. Send it to complete your request: the clinic will confirm the slot.","appointment.successRef":"Request reference: #{id}","appointment.openWhatsApp":"Open WhatsApp","appointment.newRequest":"New request","appointment.asideTitle":"Prefer to talk to someone?","appointment.asideText":"The clinic answers by phone and on WhatsApp during opening hours.","appointment.asideWhatsApp":"Message on WhatsApp","appointment.asideHours":"Hours","appointment.asideAddress":"Address","appointment.hoursSummary":"Sunday from 8:00 AM · other days to be confirmed","appointment.waGreeting":"Hello, I would like some information about Bouzemi Seif Eddine Dental Clinic.","appointment.msgIntro":"Hello, I would like to book an appointment at Bouzemi Seif Eddine Dental Clinic.","appointment.msgName":"Name","appointment.msgPhone":"Phone","appointment.msgService":"Service","appointment.msgDate":"Preferred date","appointment.msgTime":"Preferred time","appointment.msgNote":"Message","appointment.msgThanks":"Thank you.","faq.eyebrow":"Frequently asked questions","faq.title":"Do you have a question?","faq.subtitle":"Answers to the most common questions. For anything else, call the clinic.","map.eyebrow":"Find us","map.title":"The clinic in Skikda","map.subtitle":"Les allées du 20 août 1955, Skikda 21000, Algeria.","map.plusCode":"Plus code: {code}","map.openMaps":"Open in Google Maps","map.iframeTitle":"Google Maps map of Bouzemi Seif Eddine Dental Clinic, Skikda","footer.tagline":"Dental clinic in Skikda: care for the whole family, prosthetics, implants, orthodontics and smile aesthetics.","footer.links":"Navigation","footer.services":"Care","footer.contact":"Contact","footer.hours":"Hours","footer.follow":"Follow the clinic","footer.rights":"All rights reserved.","footer.admin":"Clinic area","footer.staticPreview":"Static version preview","footer.staticDownload":"Download the site (ZIP)","footer.facebook":"Facebook","footer.instagram":"Instagram","footer.linkPending":"Link to add","footer.sunday":"Sunday: from 8:00 AM","footer.otherDays":"Other days: to be confirmed","footer.legalNote":"The medical information on this website is general and does not replace a consultation.","fab.label":"Chat on WhatsApp","fab.tooltip":"Message on WhatsApp"}};
  var ICONS = {"menu":"<path d=\"M4 5h16\" key=\"1tepv9\"/><path d=\"M4 12h16\" key=\"1lakjw\"/><path d=\"M4 19h16\" key=\"1djgab\"/>","x":"<path d=\"M18 6 6 18\" key=\"1bl5f8\"/><path d=\"m6 6 12 12\" key=\"d8bk6v\"/>","phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\" key=\"9njp5v\"/>","arrow-right":"<path d=\"M5 12h14\" key=\"1ays0h\"/><path d=\"m12 5 7 7-7 7\" key=\"xquz4c\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\" key=\"mthhwq\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\" key=\"1mglay\"/><path d=\"M12 6v6l4 2\" key=\"mmk7yg\"/>","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" key=\"r04s7s\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" key=\"1yyitq\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" key=\"16gr8j\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" key=\"kshegd\"/><circle cx=\"9\" cy=\"7\" r=\"4\" key=\"nufk8\"/>","phone-call":"<path d=\"M13 2a9 9 0 0 1 9 9\" key=\"1itnx2\"/><path d=\"M13 6a5 5 0 0 1 5 5\" key=\"11nki7\"/><path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\" key=\"9njp5v\"/>","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" key=\"1r0f0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\" key=\"ilqhr7\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" key=\"1mglay\"/><path d=\"M12 16v-4\" key=\"1dtifu\"/><path d=\"M12 8h.01\" key=\"e9boi3\"/>","image-plus":"<path d=\"M16 5h6\" key=\"1vod17\"/><path d=\"M19 2v6\" key=\"4bpg5p\"/><path d=\"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5\" key=\"1ue2ih\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" key=\"1xmnt7\"/><circle cx=\"9\" cy=\"9\" r=\"2\" key=\"af1f0g\"/>","graduation-cap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" key=\"j76jl0\"/><path d=\"M22 10v6\" key=\"1lu8f3\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" key=\"1r8lef\"/>","award":"<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" key=\"1yiouv\"/><circle cx=\"12\" cy=\"8\" r=\"6\" key=\"1vp47v\"/>","plus":"<path d=\"M5 12h14\" key=\"1ays0h\"/><path d=\"M12 5v14\" key=\"s699le\"/>","alert-circle":"<circle cx=\"12\" cy=\"12\" r=\"10\" key=\"1mglay\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" key=\"1pkeuh\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" key=\"4dfq90\"/>","check-circle-2":"<circle cx=\"12\" cy=\"12\" r=\"10\" key=\"1mglay\"/><path d=\"m9 12 2 2 4-4\" key=\"dzmm74\"/>","external-link":"<path d=\"M15 3h6v6\" key=\"1q9fwt\"/><path d=\"M10 14 21 3\" key=\"gplh6r\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" key=\"a6xqqp\"/>","navigation":"<polygon points=\"3 11 22 2 13 21 11 13 3 11\" key=\"1ltx0t\"/>","facebook":"<path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\" key=\"1jg4f8\"/>","instagram":"<rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" rx=\"5\" ry=\"5\" key=\"2e1cvw\"/><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\" key=\"9exkf1\"/><line x1=\"17.5\" x2=\"17.51\" y1=\"6.5\" y2=\"6.5\" key=\"r4j83e\"/>","quote":"<path d=\"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\" key=\"rib7q0\"/><path d=\"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\" key=\"1ymkrd\"/>","stethoscope":"<path d=\"M11 2v2\" key=\"1539x4\"/><path d=\"M5 2v2\" key=\"1yf1q8\"/><path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\" key=\"rb5t3r\"/><path d=\"M8 15a6 6 0 0 0 12 0v-3\" key=\"x18d4x\"/><circle cx=\"20\" cy=\"10\" r=\"2\" key=\"ts1r5v\"/>","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" key=\"1s2grr\"/><path d=\"M20 2v4\" key=\"1rf3ol\"/><path d=\"M22 4h-4\" key=\"gwowj6\"/><circle cx=\"4\" cy=\"20\" r=\"2\" key=\"6kqj1y\"/>","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" key=\"oel41y\"/><path d=\"m9 12 2 2 4-4\" key=\"dzmm74\"/>","crown":"<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\" key=\"1vdc57\"/><path d=\"M5 21h14\" key=\"11awu3\"/>","anchor":"<path d=\"M12 6v16\" key=\"nqf5sj\"/><path d=\"m19 13 2-1a9 9 0 0 1-18 0l2 1\" key=\"y7qv08\"/><path d=\"M9 11h6\" key=\"1fldmi\"/><circle cx=\"12\" cy=\"4\" r=\"2\" key=\"muu5ef\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" key=\"4exip2\"/><path d=\"M12 2v2\" key=\"tus03m\"/><path d=\"M12 20v2\" key=\"1lh1kg\"/><path d=\"m4.93 4.93 1.41 1.41\" key=\"149t6j\"/><path d=\"m17.66 17.66 1.41 1.41\" key=\"ptbguv\"/><path d=\"M2 12h2\" key=\"1t8f8n\"/><path d=\"M20 12h2\" key=\"1q8mjw\"/><path d=\"m6.34 17.66-1.41 1.41\" key=\"1m8zz5\"/><path d=\"m19.07 4.93-1.41 1.41\" key=\"1shlcs\"/>","baby":"<path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\" key=\"1u7htd\"/><path d=\"M15 12h.01\" key=\"1k8ypt\"/><path d=\"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\" key=\"11xh7x\"/><path d=\"M9 12h.01\" key=\"157uk2\"/>","siren":"<path d=\"M7 18v-6a5 5 0 1 1 10 0v6\" key=\"pcx96s\"/><path d=\"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z\" key=\"1b4s83\"/><path d=\"M21 12h1\" key=\"jtio3y\"/><path d=\"M18.5 4.5 18 5\" key=\"g5sp9y\"/><path d=\"M2 12h1\" key=\"1uaihz\"/><path d=\"M12 2v1\" key=\"11qlp1\"/><path d=\"m4.929 4.929.707.707\" key=\"1i51kw\"/><path d=\"M12 12v6\" key=\"3ahymv\"/>","heart-pulse":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" key=\"mvr1a0\"/><path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" key=\"auskq0\"/>","gem":"<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\" key=\"b3dvk1\"/><path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\" key=\"7w4byz\"/><path d=\"M2 9h20\" key=\"16fsjt\"/>","scan-line":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" key=\"aa7l1z\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\" key=\"4qcy5o\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" key=\"6vwrx8\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" key=\"ioqczr\"/><path d=\"M7 12h10\" key=\"b7w52i\"/>","syringe":"<path d=\"m18 2 4 4\" key=\"22kx64\"/><path d=\"m17 7 3-3\" key=\"1w1zoj\"/><path d=\"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5\" key=\"1exhtz\"/><path d=\"m9 11 4 4\" key=\"rovt3i\"/><path d=\"m5 19-3 3\" key=\"59f2uf\"/><path d=\"m14 4 6 6\" key=\"yqp9t2\"/>","scissors":"<circle cx=\"6\" cy=\"6\" r=\"3\" key=\"1lh9wr\"/><path d=\"M8.12 8.12 12 12\" key=\"1alkpv\"/><path d=\"M20 4 8.12 15.88\" key=\"xgtan2\"/><circle cx=\"6\" cy=\"18\" r=\"3\" key=\"fqmcym\"/><path d=\"M14.8 14.8 20 20\" key=\"ptml3r\"/>","bone":"<path d=\"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z\" key=\"w610uw\"/>","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" key=\"zw3jo\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" key=\"1wduqc\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" key=\"kqbvx6\"/>","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" key=\"kfwtm\"/>","smile":"<circle cx=\"12\" cy=\"12\" r=\"10\" key=\"1mglay\"/><path d=\"M8 14s1.5 2 4 2 4-2 4-2\" key=\"1y1vjs\"/><line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" key=\"yxxnd0\"/><line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" key=\"1p4y9e\"/>"};
  var META = {"titles":{"fr":"Cabinet dentaire Bouzemi Seif Eddine — Dentiste à Skikda | طبيب أسنان سكيكدة","ar":"عيادة أسنان بوزمي سيف الدين — طبيب أسنان في سكيكدة | Dentiste Skikda","en":"Bouzemi Seif Eddine Dental Clinic — Dentist in Skikda, Algeria"},"descriptions":{"fr":"Cabinet dentaire Bouzemi Seif Eddine à Skikda : consultation, détartrage, soins et dévitalisation, extraction, prothèses, implants, blanchiment, orthodontie et pédodontie. Les allées du 20 août 1955, Skikda 21000. Rendez-vous au 0558 12 15 56. طبيب أسنان في سكيكدة.","ar":"عيادة أسنان بوزمي سيف الدين في سكيكدة: استشارة، تنظيف الجير، علاجات وعلاج العصب، قلع الأسنان، تركيبات، زراعة، تبييض، تقويم وطب أسنان الأطفال. ألاي دو 20 أوت 1955، سكيكدة 21000. الحجز على 0558 12 15 56.","en":"Bouzemi Seif Eddine Dental Clinic in Skikda: consultation, scaling, fillings and root canals, extraction, prosthetics, implants, whitening, orthodontics and children’s dentistry. Les allées du 20 août 1955, Skikda 21000. Book on 0558 12 15 56."}};

  var LANGS = [
    { code: 'fr', label: 'Français', short: 'FR' },
    { code: 'ar', label: 'العربية', short: 'ع' },
    { code: 'en', label: 'English', short: 'EN' }
  ];

  var NAV = [
    { href: '#services', key: 'nav.services' },
    { href: '#cabinet', key: 'nav.about' },
    { href: '#galerie', key: 'nav.gallery' },
    { href: '#avis', key: 'nav.reviews' },
    { href: '#horaires', key: 'nav.hours' },
    { href: '#faq', key: 'nav.faq' }
  ];

  var FOOTER_LINKS = [
    { href: '#accueil', key: 'nav.home' },
    { href: '#services', key: 'nav.services' },
    { href: '#cabinet', key: 'nav.about' },
    { href: '#galerie', key: 'nav.gallery' },
    { href: '#avis', key: 'nav.reviews' },
    { href: '#horaires', key: 'nav.hours' },
    { href: '#faq', key: 'nav.faq' },
    { href: '#contact', key: 'nav.contact' }
  ];

  var SERVICE_ICONS = {
    stethoscope: 'stethoscope',
    sparkles: 'sparkles',
    shield: 'shield-check',
    crown: 'crown',
    anchor: 'anchor',
    sun: 'sun',
    baby: 'baby',
    siren: 'siren',
    'heart-pulse': 'heart-pulse',
    gem: 'gem',
    'scan-line': 'scan-line',
    syringe: 'syringe',
    scissors: 'scissors',
    bone: 'bone',
    layers: 'layers',
    moon: 'moon',
    smile: 'smile'
  };

  var profile = SITE.profile || {};
  var services = SITE.services || [];
  var reviews = SITE.reviews || [];
  var gallery = SITE.gallery || [];
  var hours = SITE.hours || [];
  var faqs = SITE.faqs || [];

  var state = {
    lang: 'fr',
    menuOpen: false,
    form: { name: '', phone: '', service: '', date: '', time: '', message: '' },
    errors: {},
    result: null
  };

  /* ------------------------------------------------------------------ utils */

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function isolateNumbers(text) {
    return String(text).replace(/\d(?:[\d\s\u00a0]{5,}\d)/g, function (match) {
      return '\u2066' + match + '\u2069';
    });
  }

  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.fr;
    var value = dict[key] != null ? dict[key] : I18N.fr[key] != null ? I18N.fr[key] : key;
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        value = value.split('{' + name + '}').join(String(vars[name]));
      });
    }
    return state.lang === 'ar' ? isolateNumbers(value) : value;
  }

  function pick(row, field) {
    if (!row) return '';
    var localized = row[field + '_' + state.lang];
    var fallback = row[field + '_fr'];
    var value =
      typeof localized === 'string' && localized.trim()
        ? localized
        : typeof fallback === 'string'
          ? fallback
          : '';
    return state.lang === 'ar' ? isolateNumbers(value) : value;
  }

  function formatRating(value) {
    var n = Number(value);
    if (!isFinite(n)) return '4.9';
    var fixed = n.toFixed(1);
    return state.lang === 'fr' ? fixed.replace('.', ',') : fixed;
  }

  function localeFor(lang) {
    if (lang === 'ar') return 'ar-DZ';
    if (lang === 'en') return 'en-GB';
    return 'fr-FR';
  }

  function formatDateLong(dateStr, lang) {
    if (!dateStr) return '';
    var date = new Date(dateStr + 'T12:00:00');
    if (isNaN(date.getTime())) return dateStr;
    try {
      return new Intl.DateTimeFormat(localeFor(lang), {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(date);
    } catch (e) {
      return dateStr;
    }
  }

  function todayISO() {
    var now = new Date();
    return (
      now.getFullYear() +
      '-' +
      String(now.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(now.getDate()).padStart(2, '0')
    );
  }

  function todayDayKey() {
    var keys = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return keys[new Date().getDay()] || 'sunday';
  }

  function isValidAlgerianPhone(value) {
    var clean = String(value || '').replace(/[\s.\-()]/g, '');
    return /^(?:0|\+?213)(?:[5-7]\d{8}|[2-4]\d{7})$/.test(clean);
  }

  function isMobileDevice() {
    return /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent || '');
  }

  function buildWhatsAppUrl(number, text) {
    var base = 'https://wa.me/' + String(number || '').replace(/[^0-9]/g, '');
    return text ? base + '?text=' + encodeURIComponent(text) : base;
  }

  function isSafeHttpUrl(value) {
    return !!value && /^https?:\/\//i.test(value);
  }

  /* ------------------------------------------------------------------ icons */

  function svg(name, cls) {
    var inner = ICONS[name] || '';
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="' +
      (cls || '') +
      '">' +
      inner +
      '</svg>'
    );
  }

  function starSolid(cls) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true" class="' +
      (cls || '') +
      '">' +
      (ICONS.star || '') +
      '</svg>'
    );
  }

  function stars(cls, count) {
    var total = count || 5;
    var out = '';
    for (var i = 0; i < total; i++) out += starSolid(cls);
    return (
      '<span class="inline-flex items-center gap-0.5 text-amber-400" role="img" aria-label="' +
      total +
      ' / 5">' +
      out +
      '</span>'
    );
  }

  function toothIcon(cls) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="' +
      (cls || '') +
      '"><path d="M12 5.6C10.3 4.3 8 3.8 6.2 4.7 4 5.8 3.3 8.4 3.8 10.9c.4 2 1.4 3.5 1.9 5.6.4 1.9.6 4.3 2 4.3 1.5 0 1.5-2.6 2.1-4.5.3-1 .9-1.8 2.2-1.8s1.9.8 2.2 1.8c.6 1.9.6 4.5 2.1 4.5 1.4 0 1.6-2.4 2-4.3.5-2.1 1.5-3.6 1.9-5.6.5-2.5-.2-5.1-2.4-6.2-1.8-.9-4.1-.4-5.8.9Z"/></svg>'
    );
  }

  function bracesIcon(cls) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="' +
      (cls || '') +
      '"><rect x="3.5" y="8" width="4.5" height="8" rx="1.4"/><rect x="9.75" y="8" width="4.5" height="8" rx="1.4"/><rect x="16" y="8" width="4.5" height="8" rx="1.4"/><path d="M2 12h20"/></svg>'
    );
  }

  function serviceIcon(name, cls) {
    if (name === 'tooth') return toothIcon(cls);
    if (name === 'braces') return bracesIcon(cls);
    var lucideName = SERVICE_ICONS[name];
    return lucideName ? svg(lucideName, cls) : toothIcon(cls);
  }

  function whatsAppIcon(cls) {
    return (
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="' +
      (cls || '') +
      '"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>'
    );
  }

  function googleIcon(cls) {
    return (
      '<svg viewBox="0 0 48 48" aria-hidden="true" class="' +
      (cls || '') +
      '"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 18.9 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.6 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>'
    );
  }

  /* ------------------------------------------------------------- primitives */

  function reveal(inner, cls, delay, instant) {
    return (
      '<div class="reveal' +
      (instant ? ' is-visible' : '') +
      (cls ? ' ' + cls : '') +
      '"' +
      (delay ? ' style="transition-delay:' + delay + 'ms"' : '') +
      '>' +
      inner +
      '</div>'
    );
  }

  function sectionHeading(opts) {
    var centered = opts.align !== 'start';
    return (
      '<div class="max-w-2xl ' +
      (centered ? 'mx-auto text-center' : 'text-start') +
      '">' +
      '<span class="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-brand-700">' +
      '<span class="h-px w-6 bg-gradient-to-r from-transparent to-gold" aria-hidden="true"></span>' +
      esc(opts.eyebrow) +
      '<span class="h-px w-6 bg-gradient-to-l from-transparent to-gold" aria-hidden="true"></span>' +
      '</span>' +
      '<h2 class="mt-4 text-[1.85rem] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[2.5rem]">' +
      esc(opts.title) +
      '</h2>' +
      (opts.subtitle
        ? '<p class="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">' + esc(opts.subtitle) + '</p>'
        : '') +
      '<span class="gold-rule mt-6' +
      (centered ? ' mx-auto' : '') +
      '" aria-hidden="true"></span>' +
      '</div>'
    );
  }

  function languageSwitcher() {
    return (
      '<div class="inline-flex items-center rounded-full border border-mint-200 bg-mint-50 p-0.5" role="group" aria-label="' +
      esc(t('nav.language')) +
      '">' +
      LANGS.map(function (item) {
        var active = item.code === state.lang;
        return (
          '<button type="button" data-action="set-lang" data-lang="' +
          item.code +
          '" aria-pressed="' +
          (active ? 'true' : 'false') +
          '" title="' +
          esc(item.label) +
          '" class="min-w-7 rounded-full px-1.5 py-1.5 text-[11px] font-extrabold leading-none transition sm:min-w-8 sm:px-2 ' +
          (active
            ? 'bg-white text-brand-800 shadow-[0_2px_8px_-2px_rgba(11,43,43,0.25)]'
            : 'text-ink-muted hover:text-ink') +
          '">' +
          esc(item.short) +
          '</button>'
        );
      }).join('') +
      '</div>'
    );
  }

  /* ----------------------------------------------------------------- header */

  function renderHeader() {
    return (
      '<header id="site-header" class="site-header sticky top-0 z-50 bg-white/80 backdrop-blur-sm transition-all duration-300">' +
      '<div aria-hidden="true" class="h-[2px] w-full bg-gradient-to-r from-transparent via-gold/80 to-transparent"></div>' +
      '<div class="container-x flex h-16 items-center justify-between gap-2 sm:h-[72px]">' +
      '<a href="#accueil" class="flex min-w-0 shrink items-center gap-2 sm:gap-2.5" aria-label="' +
      esc(t('brand.full')) +
      '">' +
      '<span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-[0_8px_18px_-8px_rgba(17,112,196,0.85)] sm:h-11 sm:w-11">' +
      toothIcon('h-5 w-5 sm:h-6 sm:w-6') +
      '</span>' +
      '<span class="flex min-w-0 flex-col leading-none">' +
      '<span class="truncate text-[9px] font-bold uppercase tracking-[0.13em] text-brand-700 sm:text-[10px] sm:tracking-[0.15em]">' +
      esc(t('brand.top')) +
      '</span>' +
      '<span class="mt-1 truncate text-[13px] font-extrabold tracking-tight text-ink sm:text-base">' +
      esc(t('brand.main')) +
      '</span>' +
      '</span>' +
      '</a>' +
      '<nav class="hidden items-center gap-0.5 lg:flex" aria-label="' +
      esc(t('footer.links')) +
      '">' +
      NAV.map(function (item) {
        return (
          '<a href="' +
          item.href +
          '" class="rounded-full px-3 py-2 text-sm font-semibold text-ink-soft transition hover:bg-mint-50 hover:text-brand-800">' +
          esc(t(item.key)) +
          '</a>'
        );
      }).join('') +
      '</nav>' +
      '<div class="flex items-center gap-1.5 sm:gap-2">' +
      languageSwitcher() +
      (profile.phone_intl
        ? '<a href="tel:' +
          esc(profile.phone_intl) +
          '" class="hidden h-10 w-10 items-center justify-center rounded-full border border-mint-200 bg-white text-brand-700 transition hover:border-brand-400 hover:bg-brand-50 lg:inline-flex" aria-label="' +
          esc(t('common.callNow') + ' ' + profile.phone) +
          '" title="' +
          esc(profile.phone) +
          '">' +
          svg('phone', 'h-4 w-4') +
          '</a>'
        : '') +
      '<a href="#rendez-vous" class="btn btn-primary btn-sm hidden lg:inline-flex">' +
      esc(t('nav.book')) +
      '</a>' +
      '<button type="button" data-action="open-menu" class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mint-50 text-ink transition hover:bg-mint-100 lg:hidden" aria-label="' +
      esc(t('nav.menu')) +
      '" aria-expanded="' +
      (state.menuOpen ? 'true' : 'false') +
      '">' +
      svg('menu', 'h-5 w-5') +
      '</button>' +
      '</div>' +
      '</div>' +
      '</header>'
    );
  }

  function renderMobileMenu() {
    if (!state.menuOpen) return '';
    var links = NAV.concat([{ href: '#contact', key: 'nav.contact' }]);
    return (
      '<div class="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="' +
      esc(t('nav.menu')) +
      '">' +
      '<button type="button" data-action="close-menu" class="fade-in absolute inset-0 h-full w-full cursor-default bg-ink/45 backdrop-blur-sm" aria-label="' +
      esc(t('nav.closeMenu')) +
      '" tabindex="-1"></button>' +
      '<div class="menu-in absolute inset-y-0 end-0 flex w-[88%] max-w-sm flex-col bg-white shadow-2xl">' +
      '<div class="flex items-center justify-between border-b border-mint-100 px-5 py-4">' +
      '<span class="flex items-center gap-2.5">' +
      '<span class="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white">' +
      toothIcon('h-6 w-6') +
      '</span>' +
      '<span class="flex flex-col leading-none">' +
      '<span class="text-[9.5px] font-bold uppercase tracking-[0.15em] text-brand-700">' +
      esc(t('brand.top')) +
      '</span>' +
      '<span class="mt-1 text-sm font-extrabold text-ink">' +
      esc(t('brand.main')) +
      '</span>' +
      '</span>' +
      '</span>' +
      '<button type="button" data-action="close-menu" class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mint-50 text-ink transition hover:bg-mint-100" aria-label="' +
      esc(t('nav.closeMenu')) +
      '">' +
      svg('x', 'h-5 w-5') +
      '</button>' +
      '</div>' +
      '<nav class="flex-1 overflow-y-auto px-3 py-4">' +
      links
        .map(function (item) {
          return (
            '<a href="' +
            item.href +
            '" data-action="close-menu" class="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-bold text-ink transition hover:bg-mint-50">' +
            esc(t(item.key)) +
            svg('chevron-right', 'h-4 w-4 text-brand-500 rtl:-scale-x-100') +
            '</a>'
          );
        })
        .join('') +
      '</nav>' +
      '<div class="space-y-2.5 border-t border-mint-100 p-5">' +
      '<a href="#rendez-vous" data-action="close-menu" class="btn btn-primary w-full">' +
      esc(t('common.book')) +
      svg('arrow-right', 'h-4 w-4 rtl:-scale-x-100') +
      '</a>' +
      (profile.phone_intl
        ? '<a href="tel:' +
          esc(profile.phone_intl) +
          '" class="btn btn-outline w-full">' +
          svg('phone', 'h-4 w-4 text-brand-600') +
          '<span dir="ltr">' +
          esc(profile.phone) +
          '</span></a>'
        : '') +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------- hero */

  function renderHero() {
    var rating = formatRating(profile.rating);
    return (
      '<section id="accueil" class="relative overflow-hidden bg-gradient-to-b from-mint-50 via-mint-50/70 to-white">' +
      '<div aria-hidden="true" class="pointer-events-none absolute -top-24 end-[-6rem] h-72 w-72 rounded-full bg-brand-200/40 blur-3xl"></div>' +
      '<div aria-hidden="true" class="pointer-events-none absolute start-[-8rem] top-48 h-80 w-80 rounded-full bg-cyan-200/40 blur-3xl"></div>' +
      '<div aria-hidden="true" class="hero-dots pointer-events-none absolute inset-x-0 top-0 h-56 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]"></div>' +
      '<div class="container-x relative grid gap-12 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24 lg:pt-20">' +
      '<div class="lg:col-span-7">' +
      reveal(
        '<span class="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/85 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700 shadow-sm backdrop-blur">' +
          '<span class="relative flex h-2 w-2" aria-hidden="true"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-60"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-brand-500"></span></span>' +
          esc(t('hero.eyebrow')) +
          '</span>' +
          '<h1 class="mt-5 text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">' +
          '<span class="block text-[0.56em] font-bold text-brand-700">' +
          esc(t('hero.titleTop')) +
          '</span>' +
          '<span class="text-gradient-ink mt-1.5 block">' +
          esc(t('hero.titleMain')) +
          '</span>' +
          '</h1>' +
          '<p class="mt-5 max-w-xl text-lg font-semibold leading-snug text-ink sm:text-xl">' +
          esc(t('hero.tagline')) +
          '</p>' +
          '<p class="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">' +
          esc(t('hero.lead')) +
          '</p>' +
          '<div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">' +
          '<a href="#rendez-vous" class="btn btn-primary">' +
          esc(t('common.book')) +
          svg('arrow-right', 'h-4 w-4 rtl:-scale-x-100') +
          '</a>' +
          '<a href="tel:' +
          esc(profile.phone_intl) +
          '" class="btn btn-outline">' +
          svg('phone', 'h-4 w-4 text-brand-600') +
          '<span dir="ltr">' +
          esc(profile.phone) +
          '</span></a>' +
          '</div>' +
          '<div class="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">' +
          '<span class="inline-flex items-center gap-2 text-ink">' +
          stars('h-4 w-4') +
          '<span class="font-extrabold">' +
          esc(rating) +
          '</span>' +
          '<span class="text-ink-muted">(' +
          esc(t('hero.ratingReviews', { count: profile.review_count })) +
          ')</span>' +
          '</span>' +
          '<span class="hidden h-4 w-px bg-mint-200 sm:block" aria-hidden="true"></span>' +
          '<span class="inline-flex items-center gap-2 font-semibold text-ink-soft">' +
          svg('clock', 'h-4 w-4 text-brand-600') +
          esc(t('hero.openChip')) +
          '</span>' +
          '</div>'
      ) +
      '</div>' +
      '<div class="lg:col-span-5">' +
      reveal(
        '<div class="relative mx-auto w-full max-w-[330px] sm:max-w-sm lg:max-w-none">' +
          '<div aria-hidden="true" class="absolute -inset-2 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-brand-200/80 via-mint-200 to-cyan-100 sm:-inset-3"></div>' +
          '<div class="relative overflow-hidden rounded-[2rem] bg-mint-100 shadow-float ring-1 ring-white/60">' +
          '<img src="' +
          esc(profile.hero_image) +
          '" alt="' +
          esc(t('hero.imageAlt')) +
          '" width="900" height="1350" fetchpriority="high" decoding="async" class="aspect-[4/5] w-full object-cover object-[50%_20%]" />' +
          '<div aria-hidden="true" class="pointer-events-none absolute inset-2.5 rounded-[1.55rem] border border-gold-soft/60"></div>' +
          '<span class="absolute end-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-brand-800 shadow-soft ring-1 ring-white/60 backdrop-blur-xl">' +
          svg('clock', 'h-3.5 w-3.5') +
          esc(t('hero.openChip')) +
          '</span>' +
          '<div class="absolute bottom-4 start-4 rounded-2xl bg-white/90 px-4 py-3 shadow-float ring-1 ring-white/60 backdrop-blur-xl">' +
          '<div class="flex items-center gap-3">' +
          '<span class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-amber-400">' +
          starSolid('h-5 w-5') +
          '</span>' +
          '<div>' +
          '<div class="flex items-baseline gap-1.5"><span class="text-xl font-extrabold leading-none text-ink">' +
          esc(rating) +
          '</span><span class="text-xs font-semibold text-ink-muted">/ 5</span></div>' +
          '<p class="mt-1 text-[11px] font-semibold text-ink-muted">' +
          esc(t('hero.ratingReviews', { count: profile.review_count })) +
          '</p>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>',
        '',
        120
      ) +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* ------------------------------------------------------------ trust strip */

  function renderTrust() {
    var items = [
      { icon: svg('users', 'h-5 w-5'), title: 'trust.1.title', text: 'trust.1.text' },
      { icon: toothIcon('h-5 w-5'), title: 'trust.2.title', text: 'trust.2.text' },
      { icon: svg('phone-call', 'h-5 w-5'), title: 'trust.3.title', text: 'trust.3.text' },
      { icon: svg('map-pin', 'h-5 w-5'), title: 'trust.4.title', text: 'trust.4.text' }
    ];
    return (
      '<section class="bg-white pb-4 pt-2 sm:pb-6">' +
      '<div class="container-x">' +
      '<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">' +
      items
        .map(function (item, index) {
          return reveal(
            '<div class="flex h-full items-start gap-3.5 rounded-3xl border border-brand-900/5 bg-white p-4 shadow-card sm:p-5">' +
              '<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/60">' +
              item.icon +
              '</span>' +
              '<div>' +
              '<h3 class="text-[15px] font-extrabold text-ink">' +
              esc(t(item.title)) +
              '</h3>' +
              '<p class="mt-1 text-[13px] leading-relaxed text-ink-soft">' +
              esc(t(item.text)) +
              '</p>' +
              '</div>' +
              '</div>',
            '',
            index * 70
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------- services */

  function renderServices() {
    var confirmed = services.filter(function (service) {
      return service.is_active !== false;
    });
    var pending = services.filter(function (service) {
      return service.is_active === false;
    });

    var confirmedCards = confirmed
      .map(function (service, index) {
        if (service.slug === 'urgences') {
          return reveal(
            '<article class="relative flex h-full flex-col gap-5 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 p-5 text-white shadow-float sm:flex-row sm:items-center sm:justify-between sm:p-7">' +
              '<div aria-hidden="true" class="dark-grid pointer-events-none absolute inset-0 opacity-50"></div>' +
              '<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"></div>' +
              '<div class="relative flex items-start gap-4">' +
              '<span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20">' +
              serviceIcon(service.icon, 'h-6 w-6') +
              '</span>' +
              '<div>' +
              '<h3 class="text-lg font-extrabold text-white">' +
              esc(pick(service, 'title')) +
              '</h3>' +
              '<p class="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-100/85">' +
              esc(pick(service, 'desc')) +
              '</p>' +
              '</div>' +
              '</div>' +
              (profile.phone_intl
                ? '<a href="tel:' +
                  esc(profile.phone_intl) +
                  '" class="btn btn-sm relative shrink-0 self-start border border-white/20 bg-white text-brand-900 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.6)] hover:bg-brand-50 sm:self-auto">' +
                  svg('phone-call', 'h-4 w-4') +
                  '<span dir="ltr">' +
                  esc(profile.phone) +
                  '</span></a>'
                : '') +
              '</article>',
            'h-full sm:col-span-2 lg:col-span-3',
            0
          );
        }
        return reveal(
          '<article class="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand-900/5 bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-float sm:p-6">' +
            '<span aria-hidden="true" class="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition duration-300 group-hover:opacity-100"></span>' +
            '<span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/60 transition duration-300 group-hover:from-brand-600 group-hover:to-brand-800 group-hover:text-white group-hover:ring-brand-500/40">' +
            serviceIcon(service.icon, 'h-6 w-6') +
            '</span>' +
            '<h3 class="mt-4 text-lg font-extrabold text-ink">' +
            esc(pick(service, 'title')) +
            '</h3>' +
            '<p class="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">' +
            esc(pick(service, 'desc')) +
            '</p>' +
            '<button type="button" data-action="select-service" data-slug="' +
            esc(service.slug) +
            '" class="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-bold text-brand-700 transition hover:text-brand-900">' +
            esc(t('services.book')) +
            svg('arrow-right', 'h-4 w-4 rtl:-scale-x-100') +
            '</button>' +
            '</article>',
          'h-full',
          (index % 3) * 70
        );
      })
      .join('');

    var pendingBlock = '';
    if (pending.length > 0) {
      pendingBlock =
        '<div class="mt-12">' +
        reveal(
          '<div class="rounded-[2rem] border border-dashed border-brand-300/80 bg-white/60 p-5 sm:p-8">' +
            '<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">' +
            '<div class="max-w-2xl">' +
            '<span class="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark">' +
            svg('info', 'h-3.5 w-3.5') +
            esc(t('services.pendingEyebrow')) +
            '</span>' +
            '<h3 class="mt-3 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">' +
            esc(t('services.pendingTitle')) +
            '</h3>' +
            '<p class="mt-2 text-sm leading-relaxed text-ink-soft">' +
            esc(t('services.pendingSubtitle')) +
            '</p>' +
            '</div>' +
            '<span class="inline-flex shrink-0 self-start rounded-full border border-dashed border-brand-300 bg-white px-3 py-1 text-[11px] font-bold text-ink-muted sm:self-auto">' +
            esc(t('services.confirmedCount', { count: pending.length })) +
            '</span>' +
            '</div>' +
            '<div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">' +
            pending
              .map(function (service, index) {
                return reveal(
                  '<article class="flex h-full flex-col rounded-2xl border border-dashed border-brand-300/70 bg-white/85 p-5 transition duration-300 hover:border-gold/60 hover:bg-white hover:shadow-card">' +
                    '<div class="flex items-start justify-between gap-3">' +
                    '<span class="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-100 text-brand-700/80">' +
                    serviceIcon(service.icon, 'h-5 w-5') +
                    '</span>' +
                    '<span class="rounded-full border border-gold/50 bg-gold/10 px-2.5 py-0.5 text-[10px] font-bold text-gold-dark">' +
                    esc(t('services.pendingBadge')) +
                    '</span>' +
                    '</div>' +
                    '<h4 class="mt-3 text-base font-extrabold text-ink">' +
                    esc(pick(service, 'title')) +
                    '</h4>' +
                    '<p class="mt-1.5 flex-1 text-[13px] leading-relaxed text-ink-soft">' +
                    esc(pick(service, 'desc')) +
                    '</p>' +
                    '<button type="button" data-action="select-service" data-slug="' +
                    esc(service.slug) +
                    '" class="mt-3 inline-flex items-center gap-1.5 self-start text-[13px] font-bold text-brand-700 transition hover:text-brand-900">' +
                    esc(t('services.pendingCta')) +
                    svg('arrow-right', 'h-3.5 w-3.5 rtl:-scale-x-100') +
                    '</button>' +
                    '</article>',
                  'h-full',
                  (index % 3) * 60
                );
              })
              .join('') +
            '</div>' +
            '</div>'
        ) +
        '</div>';
    }

    return (
      '<section id="services" class="relative bg-mint-50 py-16 sm:py-20 lg:py-24">' +
      '<div class="container-x">' +
      sectionHeading({ eyebrow: t('services.eyebrow'), title: t('services.title'), subtitle: t('services.subtitle') }) +
      '<div class="mt-10 flex flex-wrap items-center justify-between gap-3">' +
      '<p class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">' +
      '<span class="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true"></span>' +
      esc(t('services.confirmedLabel')) +
      '</p>' +
      '<span class="inline-flex rounded-full border border-brand-200/70 bg-white/80 px-3 py-1 text-[11px] font-bold text-brand-700">' +
      esc(t('services.confirmedCount', { count: confirmed.length })) +
      '</span>' +
      '</div>' +
      '<div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">' +
      confirmedCards +
      '</div>' +
      pendingBlock +
      '<p class="mx-auto mt-8 flex max-w-xl items-start justify-center gap-2 text-center text-sm text-ink-muted">' +
      svg('info', 'mt-0.5 h-4 w-4 shrink-0 text-brand-500') +
      '<span>' +
      esc(t('services.note')) +
      '</span>' +
      '</p>' +
      '</div>' +
      '</section>'
    );
  }

  /* ------------------------------------------------------------------ about */

  function renderAbout() {
    var creds = [
      { key: 'about.cred1', icon: svg('graduation-cap', 'h-4 w-4 shrink-0 text-brand-600') },
      { key: 'about.cred2', icon: svg('award', 'h-4 w-4 shrink-0 text-brand-600') },
      { key: 'about.cred3', icon: svg('users', 'h-4 w-4 shrink-0 text-brand-600') }
    ];
    return (
      '<section id="cabinet" class="bg-white py-16 sm:py-20 lg:py-24">' +
      '<div class="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">' +
      '<div class="lg:col-span-7">' +
      reveal(
        sectionHeading({ align: 'start', eyebrow: t('about.eyebrow'), title: t('about.title') }) +
          '<p class="mt-5 text-[15px] leading-relaxed text-ink-soft sm:text-base">' +
          esc(pick(profile, 'about')) +
          '</p>' +
          '<p class="mt-4 text-[15px] leading-relaxed text-ink-soft sm:text-base">' +
          esc(t('about.p2')) +
          '</p>' +
          '<div class="mt-7 rounded-3xl border border-dashed border-brand-300 bg-mint-50/80 p-4 sm:p-5">' +
          '<p class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">' +
          svg('info', 'h-4 w-4') +
          esc(t('about.credTitle')) +
          '</p>' +
          '<ul class="mt-3 space-y-2">' +
          creds
            .map(function (cred) {
              return (
                '<li class="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl bg-white/90 px-3.5 py-2.5 text-sm font-semibold text-ink-soft">' +
                cred.icon +
                '<span class="flex-1">' +
                esc(t(cred.key)) +
                '</span>' +
                '<span class="rounded-full border border-dashed border-brand-300 px-2 py-0.5 text-[10px] font-bold text-brand-700">' +
                esc(t('common.placeholder')) +
                '</span>' +
                '</li>'
              );
            })
            .join('') +
          '</ul>' +
          '<p class="mt-3 text-xs text-ink-muted">' +
          esc(t('about.credNote')) +
          '</p>' +
          '</div>'
      ) +
      '</div>' +
      '<div class="lg:col-span-5">' +
      reveal(
        '<div class="relative mx-auto max-w-sm lg:max-w-none">' +
          '<div aria-hidden="true" class="absolute -inset-2 -rotate-2 rounded-[2.4rem] bg-gradient-to-br from-mint-100 to-brand-100"></div>' +
          '<div class="relative rounded-[2rem] border border-brand-900/5 bg-white p-4 shadow-card">' +
          '<div class="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-brand-300/80 bg-mint-50 p-5 text-center">' +
          '<span class="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">' +
          svg('image-plus', 'h-6 w-6') +
          '</span>' +
          '<span class="text-sm font-bold text-ink">' +
          esc(t('about.photoPlaceholder')) +
          '</span>' +
          '<span class="text-xs text-ink-muted">' +
          esc(t('about.photoHint')) +
          '</span>' +
          '</div>' +
          '<div class="px-2 pb-1 pt-5">' +
          '<p class="text-lg font-extrabold text-ink">' +
          esc(pick(profile, 'dentist_name')) +
          '</p>' +
          '<p class="mt-0.5 text-sm font-bold text-brand-700">' +
          esc(t('about.doctorRole')) +
          '</p>' +
          '<p class="mt-3 text-sm leading-relaxed text-ink-soft">' +
          esc(pick(profile, 'doctor_bio')) +
          '</p>' +
          '</div>' +
          '</div>' +
          '</div>',
        '',
        120
      ) +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* ------------------------------------------------------------- case study */

  function renderCase() {
    return (
      '<section class="bg-white pb-16 sm:pb-20 lg:pb-24">' +
      '<div class="container-x">' +
      reveal(
        '<div class="relative overflow-hidden rounded-[2rem] border border-brand-900/5 bg-mint-50 p-5 sm:p-8 lg:p-10">' +
          '<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"></div>' +
          '<div class="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">' +
          '<div class="lg:col-span-5">' +
          '<span class="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700 shadow-sm">' +
          '<span class="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true"></span>' +
          esc(t('case.eyebrow')) +
          '</span>' +
          '<h2 class="mt-4 text-[1.7rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">' +
          esc(t('case.title')) +
          '</h2>' +
          '<p class="mt-3 text-base leading-relaxed text-ink-soft">' +
          esc(t('case.subtitle')) +
          '</p>' +
          '<dl class="mt-6 space-y-3">' +
          '<div class="rounded-2xl bg-white/85 px-4 py-3">' +
          '<dt class="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">' +
          esc(t('case.treatment')) +
          '</dt>' +
          '<dd class="mt-1.5 inline-flex items-center rounded-full border border-dashed border-brand-300 px-3 py-1 text-[13px] font-bold text-brand-700">' +
          esc(t('case.treatmentValue')) +
          '</dd>' +
          '</div>' +
          '<div class="rounded-2xl bg-white/85 px-4 py-3">' +
          '<dt class="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">' +
          esc(t('case.duration')) +
          '</dt>' +
          '<dd class="mt-1.5 inline-flex items-center rounded-full border border-dashed border-brand-300 px-3 py-1 text-[13px] font-bold text-brand-700">' +
          esc(t('case.durationValue')) +
          '</dd>' +
          '</div>' +
          '</dl>' +
          '<p class="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">' +
          svg('info', 'mt-0.5 h-4 w-4 shrink-0 text-brand-500') +
          '<span>' +
          esc(t('case.note')) +
          '</span>' +
          '</p>' +
          '</div>' +
          '<div class="lg:col-span-7">' +
          '<div class="grid grid-cols-2 gap-3 sm:gap-4">' +
          '<figure class="relative overflow-hidden rounded-2xl bg-white shadow-soft">' +
          '<img src="' +
          esc(profile.case_before_image) +
          '" alt="' +
          esc(t('case.imagesAltBefore')) +
          '" width="720" height="360" loading="lazy" decoding="async" class="aspect-[2/1] w-full object-cover" />' +
          '<figcaption class="absolute bottom-2 start-2 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-ink shadow-sm">' +
          esc(t('case.before')) +
          '</figcaption>' +
          '</figure>' +
          '<figure class="relative overflow-hidden rounded-2xl bg-white shadow-soft">' +
          '<img src="' +
          esc(profile.case_after_image) +
          '" alt="' +
          esc(t('case.imagesAltAfter')) +
          '" width="720" height="360" loading="lazy" decoding="async" class="aspect-[2/1] w-full object-cover" />' +
          '<figcaption class="absolute bottom-2 start-2 rounded-full bg-brand-600 px-3 py-1 text-xs font-extrabold text-white shadow-sm">' +
          esc(t('case.after')) +
          '</figcaption>' +
          '</figure>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>'
      ) +
      '</div>' +
      '</section>'
    );
  }

  /* ---------------------------------------------------------------- gallery */

  function renderGallery() {
    return (
      '<section id="galerie" class="bg-mint-50 py-16 sm:py-20 lg:py-24">' +
      '<div class="container-x">' +
      sectionHeading({ eyebrow: t('gallery.eyebrow'), title: t('gallery.title'), subtitle: t('gallery.subtitle') }) +
      '<div class="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">' +
      gallery
        .map(function (item, index) {
          var inner = item.image_url
            ? '<figure class="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-mint-100 shadow-card">' +
              '<img src="' +
              esc(item.image_url) +
              '" alt="' +
              esc(pick(item, 'title')) +
              '" loading="lazy" decoding="async" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />' +
              '<figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 via-ink/30 to-transparent p-3 pt-10 text-sm font-extrabold text-white sm:p-4">' +
              esc(pick(item, 'title')) +
              '</figcaption>' +
              '</figure>'
            : '<div class="flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-3xl border-2 border-dashed border-brand-300/70 bg-white/70 p-3 text-center sm:gap-2 sm:p-4">' +
              '<span class="flex h-10 w-10 items-center justify-center rounded-full bg-mint-100 text-brand-700">' +
              svg('image-plus', 'h-5 w-5') +
              '</span>' +
              '<span class="text-[13px] font-extrabold leading-tight text-ink sm:text-sm">' +
              esc(pick(item, 'title')) +
              '</span>' +
              '<span class="text-[10px] font-semibold text-ink-muted sm:text-[11px]">' +
              esc(t('common.photoComingSoon')) +
              '</span>' +
              '</div>';
          return reveal(inner, '', (index % 3) * 70);
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* ---------------------------------------------------------------- reviews */

  function renderReviews() {
    var rating = formatRating(profile.rating);
    return (
      '<section id="avis" class="bg-white py-16 sm:py-20 lg:py-24">' +
      '<div class="container-x">' +
      sectionHeading({ eyebrow: t('reviews.eyebrow'), title: t('reviews.title'), subtitle: t('reviews.subtitle') }) +
      reveal(
        '<div class="relative mx-auto mt-10 flex max-w-2xl flex-col items-center gap-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-900 via-brand-950 to-[#071a30] px-6 py-8 text-center text-white shadow-float sm:flex-row sm:justify-between sm:gap-8 sm:px-9 sm:text-start">' +
          '<div aria-hidden="true" class="dark-grid pointer-events-none absolute inset-0 opacity-70"></div>' +
          '<div aria-hidden="true" class="pointer-events-none absolute -end-12 -top-16 h-48 w-48 rounded-full bg-brand-500/30 blur-3xl"></div>' +
          '<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"></div>' +
          '<div class="relative flex items-center gap-4">' +
          '<span class="text-gradient-gold text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">' +
          esc(rating) +
          '</span>' +
          '<div>' +
          stars('h-5 w-5') +
          '<p class="mt-1.5 text-sm font-bold text-white">' +
          esc(t('reviews.count', { rating: rating, count: profile.review_count })) +
          '</p>' +
          '<p class="mt-0.5 text-xs text-brand-100/70">' +
          esc(t('reviews.note')) +
          '</p>' +
          '</div>' +
          '</div>' +
          '<a href="' +
          esc(profile.google_reviews_url) +
          '" target="_blank" rel="noopener noreferrer" class="btn btn-sm relative shrink-0 border border-white/25 bg-white text-ink shadow-[0_14px_30px_-16px_rgba(0,0,0,0.6)] hover:bg-brand-50">' +
          googleIcon('h-4 w-4') +
          '<span>' +
          esc(t('common.seeAllReviews')) +
          '</span>' +
          svg('external-link', 'h-3.5 w-3.5 text-ink-muted') +
          '</a>' +
          '</div>'
      ) +
      '<div class="mt-6 grid gap-4 md:grid-cols-3">' +
      reviews
        .map(function (review, index) {
          return reveal(
            '<figure class="flex h-full flex-col rounded-[1.75rem] border border-brand-900/5 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-float">' +
              svg('quote', 'h-7 w-7 text-gold rtl:-scale-x-100') +
              '<blockquote dir="ltr" lang="en" class="mt-3 flex-1 text-start text-xl font-bold leading-snug text-ink">“' +
              esc(review.excerpt) +
              '”</blockquote>' +
              '<figcaption class="mt-5 flex items-center justify-between gap-2 border-t border-mint-100 pt-4">' +
              stars('h-4 w-4') +
              '<span class="inline-flex items-center gap-1.5 text-xs font-bold text-ink-muted">' +
              googleIcon('h-3.5 w-3.5') +
              esc(t('reviews.source')) +
              '</span>' +
              '</figcaption>' +
              '</figure>',
            'h-full',
            index * 80
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* ------------------------------------------------------------------ hours */

  function renderHours() {
    var today = todayDayKey();
    var rows = hours
      .map(function (item) {
        var isToday = item.day_key === today;
        var value;
        if (item.is_closed) {
          value = '<span class="font-semibold text-ink-muted">' + esc(t('common.closed')) + '</span>';
        } else if (item.opens) {
          value =
            '<span class="font-extrabold tabular-nums text-ink" dir="ltr">' +
            esc(item.opens) +
            '</span>' +
            '<span class="text-ink-muted" aria-hidden="true">–</span>' +
            (item.closes
              ? '<span class="font-extrabold tabular-nums text-ink" dir="ltr">' + esc(item.closes) + '</span>'
              : '<span class="rounded-full border border-dashed border-brand-300 bg-white px-2.5 py-1 text-[11px] font-bold text-brand-700">' +
                esc(t('hours.closing')) +
                '</span>');
        } else {
          value =
            '<span class="rounded-full border border-dashed border-brand-300 bg-white px-2.5 py-1 text-[11px] font-bold text-brand-700">' +
            esc(t('hours.toConfirm')) +
            '</span>';
        }
        return (
          '<li class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 rounded-2xl px-4 py-3.5 ' +
          (isToday ? 'bg-brand-50 ring-1 ring-brand-100' : '') +
          '">' +
          '<span class="flex items-center gap-2 text-[15px] font-bold text-ink">' +
          esc(pick(item, 'label')) +
          (isToday
            ? '<span class="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-extrabold text-white">' +
              esc(t('common.today')) +
              '</span>'
            : '') +
          '</span>' +
          '<span class="flex flex-wrap items-center gap-2 text-sm">' +
          value +
          '</span>' +
          '</li>'
        );
      })
      .join('');

    return (
      '<section id="horaires" class="bg-mint-50 py-16 sm:py-20 lg:py-24">' +
      '<div class="container-x grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">' +
      '<div class="lg:col-span-5">' +
      sectionHeading({ align: 'start', eyebrow: t('hours.eyebrow'), title: t('hours.title'), subtitle: t('hours.subtitle') }) +
      '<div class="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-700 to-brand-600 px-4 py-2 text-sm font-bold text-white shadow-[0_12px_24px_-12px_rgba(17,112,196,0.9)]">' +
      svg('clock', 'h-4 w-4') +
      esc(t('hours.sundayChip')) +
      '</div>' +
      '<p class="mt-5 max-w-md text-sm leading-relaxed text-ink-soft">' +
      esc(t('hours.note', { phone: profile.phone })) +
      '</p>' +
      '<a href="tel:' +
      esc(profile.phone_intl) +
      '" class="btn btn-outline mt-5">' +
      svg('phone', 'h-4 w-4 text-brand-600') +
      '<span dir="ltr">' +
      esc(profile.phone) +
      '</span></a>' +
      '</div>' +
      '<div class="lg:col-span-7">' +
      reveal('<div class="rounded-[2rem] border border-brand-900/5 bg-white p-2.5 shadow-card sm:p-4"><ul>' + rows + '</ul></div>') +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* -------------------------------------------------------------- emergency */

  function renderEmergency() {
    var tips = ['emergency.tip1', 'emergency.tip2', 'emergency.tip3', 'emergency.tip4'];
    return (
      '<section class="bg-white py-16 sm:py-20 lg:py-24">' +
      '<div class="container-x">' +
      reveal(
        '<div class="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 p-6 text-white shadow-float sm:p-10 lg:p-12">' +
          '<div aria-hidden="true" class="pointer-events-none absolute -end-20 -top-24 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl"></div>' +
          '<div aria-hidden="true" class="dark-grid pointer-events-none absolute inset-0 opacity-50"></div>' +
          '<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"></div>' +
          '<div class="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">' +
          '<div class="lg:col-span-6">' +
          '<span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-100 ring-1 ring-white/15">' +
          svg('alert-circle', 'h-4 w-4') +
          esc(t('emergency.eyebrow')) +
          '</span>' +
          '<h2 class="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">' +
          esc(t('emergency.title')) +
          '</h2>' +
          '<p class="mt-4 max-w-xl text-[15px] leading-relaxed text-brand-100/90 sm:text-base">' +
          esc(t('emergency.text', { phone: profile.phone })) +
          '</p>' +
          '<a href="tel:' +
          esc(profile.phone_intl) +
          '" class="mt-7 inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-brand-900 shadow-float transition hover:-translate-y-0.5 hover:bg-brand-50">' +
          '<span class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">' +
          svg('phone-call', 'h-5 w-5') +
          '</span>' +
          '<span class="flex flex-col items-start leading-tight">' +
          '<span class="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">' +
          esc(t('emergency.call')) +
          '</span>' +
          '<span class="text-xl font-extrabold tracking-wide sm:text-2xl" dir="ltr">' +
          esc(profile.phone) +
          '</span>' +
          '</span>' +
          '</a>' +
          '<p class="mt-4 text-xs text-brand-200/80">' +
          esc(t('emergency.note')) +
          '</p>' +
          '</div>' +
          '<div class="lg:col-span-6">' +
          '<ul class="grid gap-3 sm:grid-cols-2">' +
          tips
            .map(function (tip, index) {
              return (
                '<li class="flex items-start gap-3 rounded-2xl bg-white/[0.07] p-4 text-sm leading-relaxed text-brand-50 ring-1 ring-white/10">' +
                '<span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-400/25 text-[11px] font-extrabold text-white">' +
                (index + 1) +
                '</span>' +
                '<span>' +
                esc(t(tip)) +
                '</span>' +
                '</li>'
              );
            })
            .join('') +
          '</ul>' +
          '</div>' +
          '</div>' +
          '</div>'
      ) +
      '</div>' +
      '</section>'
    );
  }

  /* ------------------------------------------------------------ appointment */

  function fieldError(name) {
    var msg = state.errors[name];
    if (!msg) return '';
    return (
      '<p id="appt-' +
      name +
      '-error" role="alert" class="mt-1.5 text-xs font-semibold text-red-600">' +
      esc(msg) +
      '</p>'
    );
  }

  function invalidAttr(name) {
    return state.errors[name] ? 'true' : 'false';
  }

  function describedBy(name) {
    return state.errors[name] ? ' aria-describedby="appt-' + name + '-error"' : '';
  }

  function renderAppointmentForm() {
    var confirmedServices = services.filter(function (item) {
      return item.is_active !== false;
    });
    var pendingServices = services.filter(function (item) {
      return item.is_active === false;
    });
    var f = state.form;

    var options = '<option value="">' + esc(t('appointment.servicePh')) + '</option>';
    options += '<optgroup label="' + esc(t('appointment.groupConfirmed')) + '">';
    confirmedServices.forEach(function (service) {
      options +=
        '<option value="' +
        esc(service.slug) +
        '"' +
        (f.service === service.slug ? ' selected' : '') +
        '>' +
        esc(pick(service, 'title')) +
        '</option>';
    });
    options += '</optgroup>';
    if (pendingServices.length > 0) {
      options += '<optgroup label="' + esc(t('appointment.groupPending')) + '">';
      pendingServices.forEach(function (service) {
        options +=
          '<option value="' +
          esc(service.slug) +
          '"' +
          (f.service === service.slug ? ' selected' : '') +
          '>' +
          esc(pick(service, 'title')) +
          ' — ' +
          esc(t('services.pendingBadge')) +
          '</option>';
      });
      options += '</optgroup>';
    }
    options +=
      '<option value="autre"' + (f.service === 'autre' ? ' selected' : '') + '>' + esc(t('appointment.other')) + '</option>';

    return (
      '<form id="appointment-form" novalidate>' +
      '<div class="grid gap-4 sm:grid-cols-2 sm:gap-5">' +
      '<div>' +
      '<label for="appt-name" class="mb-1.5 block text-sm font-bold text-ink">' +
      esc(t('appointment.name')) +
      ' <span class="text-brand-600">*</span></label>' +
      '<input id="appt-name" name="name" type="text" autocomplete="name" class="field" placeholder="' +
      esc(t('appointment.namePh')) +
      '" value="' +
      esc(f.name) +
      '" aria-invalid="' +
      invalidAttr('name') +
      '"' +
      describedBy('name') +
      ' maxlength="120" />' +
      fieldError('name') +
      '</div>' +
      '<div>' +
      '<label for="appt-phone" class="mb-1.5 block text-sm font-bold text-ink">' +
      esc(t('appointment.phone')) +
      ' <span class="text-brand-600">*</span></label>' +
      '<input id="appt-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" class="field text-start" placeholder="' +
      esc(t('appointment.phonePh')) +
      '" value="' +
      esc(f.phone) +
      '" aria-invalid="' +
      invalidAttr('phone') +
      '"' +
      describedBy('phone') +
      ' maxlength="30" />' +
      fieldError('phone') +
      '</div>' +
      '<div class="sm:col-span-2">' +
      '<label for="appt-service" class="mb-1.5 block text-sm font-bold text-ink">' +
      esc(t('appointment.service')) +
      ' <span class="text-brand-600">*</span></label>' +
      '<select id="appt-service" name="service" class="field" aria-invalid="' +
      invalidAttr('service') +
      '"' +
      describedBy('service') +
      '>' +
      options +
      '</select>' +
      fieldError('service') +
      '</div>' +
      '<div>' +
      '<label for="appt-date" class="mb-1.5 block text-sm font-bold text-ink">' +
      esc(t('appointment.date')) +
      ' <span class="text-brand-600">*</span></label>' +
      '<input id="appt-date" name="date" type="date" min="' +
      todayISO() +
      '" dir="ltr" class="field text-start" value="' +
      esc(f.date) +
      '" aria-invalid="' +
      invalidAttr('date') +
      '"' +
      describedBy('date') +
      ' />' +
      fieldError('date') +
      '</div>' +
      '<div>' +
      '<label for="appt-time" class="mb-1.5 block text-sm font-bold text-ink">' +
      esc(t('appointment.time')) +
      ' <span class="text-brand-600">*</span></label>' +
      '<input id="appt-time" name="time" type="time" dir="ltr" class="field text-start" value="' +
      esc(f.time) +
      '" aria-invalid="' +
      invalidAttr('time') +
      '"' +
      describedBy('time') +
      ' />' +
      fieldError('time') +
      '</div>' +
      '<div class="sm:col-span-2">' +
      '<label for="appt-message" class="mb-1.5 block text-sm font-bold text-ink">' +
      esc(t('appointment.message')) +
      ' <span class="font-medium text-ink-muted">(' +
      esc(t('common.optional')) +
      ')</span></label>' +
      '<textarea id="appt-message" name="message" rows="3" class="field resize-y" placeholder="' +
      esc(t('appointment.messagePh')) +
      '" maxlength="600">' +
      esc(f.message) +
      '</textarea>' +
      '</div>' +
      '</div>' +
      '<button type="submit" class="btn btn-wa mt-6 w-full">' +
      whatsAppIcon('h-5 w-5') +
      esc(t('appointment.submit')) +
      '</button>' +
      '<p class="mt-3 text-center text-xs leading-relaxed text-ink-muted">' +
      esc(t('appointment.privacy', { phone: profile.phone })) +
      '</p>' +
      '</form>'
    );
  }

  function renderAppointmentSuccess() {
    return (
      '<div class="flex flex-col items-center py-4 text-center sm:py-8">' +
      '<span class="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">' +
      svg('check-circle-2', 'h-8 w-8') +
      '</span>' +
      '<h3 class="mt-4 text-2xl font-extrabold text-ink">' +
      esc(t('appointment.successTitle')) +
      '</h3>' +
      '<p class="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">' +
      esc(t('appointment.successText')) +
      '</p>' +
      '<div class="mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">' +
      '<a href="' +
      esc(state.result.waUrl) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-wa">' +
      whatsAppIcon('h-5 w-5') +
      esc(t('appointment.openWhatsApp')) +
      '</a>' +
      '<a href="tel:' +
      esc(profile.phone_intl) +
      '" class="btn btn-outline">' +
      svg('phone', 'h-4 w-4 text-brand-600') +
      '<span dir="ltr">' +
      esc(profile.phone) +
      '</span></a>' +
      '</div>' +
      '<button type="button" data-action="reset-form" class="mt-5 text-sm font-bold text-brand-700 underline-offset-4 transition hover:text-brand-900 hover:underline">' +
      esc(t('appointment.newRequest')) +
      '</button>' +
      '</div>'
    );
  }

  function renderAppointment(instant) {
    var waGreeting = buildWhatsAppUrl(profile.whatsapp, t('appointment.waGreeting'));
    return (
      '<section id="rendez-vous" class="bg-mint-50 py-16 sm:py-20 lg:py-24">' +
      '<div class="container-x">' +
      sectionHeading({ eyebrow: t('appointment.eyebrow'), title: t('appointment.title'), subtitle: t('appointment.subtitle') }) +
      '<div class="mt-10 grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">' +
      reveal(
        '<div class="rounded-[2rem] border border-brand-900/5 bg-white p-5 shadow-card sm:p-8">' +
          (state.result ? renderAppointmentSuccess() : renderAppointmentForm()) +
          '</div>',
        'lg:col-span-7',
        0,
        instant
      ) +
      reveal(
        '<div class="flex flex-col gap-4">' +
          '<div class="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 p-6 text-white shadow-float sm:p-7">' +
          '<div aria-hidden="true" class="dark-grid pointer-events-none absolute inset-0 opacity-50"></div>' +
          '<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"></div>' +
          '<div class="relative">' +
          '<h3 class="text-xl font-extrabold">' +
          esc(t('appointment.asideTitle')) +
          '</h3>' +
          '<p class="mt-2 text-sm leading-relaxed text-brand-100/85">' +
          esc(t('appointment.asideText')) +
          '</p>' +
          '<a href="' +
          esc(waGreeting) +
          '" target="_blank" rel="noopener noreferrer" class="btn btn-wa mt-5 w-full">' +
          whatsAppIcon('h-5 w-5') +
          esc(t('appointment.asideWhatsApp')) +
          '</a>' +
          '<a href="tel:' +
          esc(profile.phone_intl) +
          '" class="btn btn-ghost-light mt-2.5 w-full">' +
          svg('phone', 'h-4 w-4') +
          '<span dir="ltr">' +
          esc(profile.phone) +
          '</span></a>' +
          '</div>' +
          '</div>' +
          '<div class="rounded-[2rem] border border-brand-900/5 bg-white p-6 shadow-card">' +
          '<div class="flex gap-3.5">' +
          '<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">' +
          svg('map-pin', 'h-5 w-5') +
          '</span>' +
          '<div>' +
          '<p class="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">' +
          esc(t('appointment.asideAddress')) +
          '</p>' +
          '<p class="mt-1 text-sm font-semibold leading-relaxed text-ink">' +
          esc(pick(profile, 'address')) +
          '</p>' +
          '</div>' +
          '</div>' +
          '<div class="mt-5 flex gap-3.5">' +
          '<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">' +
          svg('clock', 'h-5 w-5') +
          '</span>' +
          '<div>' +
          '<p class="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">' +
          esc(t('appointment.asideHours')) +
          '</p>' +
          '<p class="mt-1 text-sm font-semibold leading-relaxed text-ink">' +
          esc(t('appointment.hoursSummary')) +
          '</p>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>',
        'lg:col-span-5',
        120,
        instant
      ) +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* -------------------------------------------------------------------- faq */

  function renderFaq() {
    return (
      '<section id="faq" class="bg-white py-16 sm:py-20 lg:py-24">' +
      '<div class="container-x">' +
      sectionHeading({ eyebrow: t('faq.eyebrow'), title: t('faq.title'), subtitle: t('faq.subtitle') }) +
      '<div class="mx-auto mt-9 max-w-3xl space-y-3">' +
      faqs
        .map(function (faq, index) {
          return reveal(
            '<details class="group rounded-2xl border border-brand-900/5 bg-white shadow-card open:shadow-soft">' +
              '<summary class="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-start text-[15px] font-bold text-ink sm:text-base [&::-webkit-details-marker]:hidden">' +
              '<span>' +
              esc(pick(faq, 'question')) +
              '</span>' +
              '<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint-100 text-brand-700 transition duration-200 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">' +
              svg('plus', 'h-4 w-4') +
              '</span>' +
              '</summary>' +
              '<p class="px-5 pb-5 text-sm leading-relaxed text-ink-soft">' +
              esc(pick(faq, 'answer')) +
              '</p>' +
              '</details>',
            '',
            Math.min(index, 4) * 50
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* -------------------------------------------------------------------- map */

  function renderMap() {
    var embedUrl =
      'https://www.google.com/maps?q=' +
      encodeURIComponent(profile.plus_code + ', Algeria') +
      '&output=embed&hl=' +
      state.lang +
      '&z=16';
    return (
      '<section id="contact" class="bg-mint-50 py-16 sm:py-20 lg:py-24">' +
      '<div class="container-x">' +
      '<div class="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">' +
      '<div class="lg:col-span-5">' +
      reveal(
        sectionHeading({ align: 'start', eyebrow: t('map.eyebrow'), title: t('map.title'), subtitle: t('map.subtitle') }) +
          '<div class="mt-6 space-y-3">' +
          '<div class="flex items-start gap-3 rounded-2xl border border-brand-900/5 bg-white p-4 shadow-card">' +
          '<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">' +
          svg('map-pin', 'h-5 w-5') +
          '</span>' +
          '<div>' +
          '<p class="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">' +
          esc(t('common.address')) +
          '</p>' +
          '<p class="mt-1 text-sm font-semibold leading-relaxed text-ink">' +
          esc(pick(profile, 'address')) +
          '</p>' +
          '</div>' +
          '</div>' +
          '<div class="flex items-start gap-3 rounded-2xl border border-brand-900/5 bg-white p-4 shadow-card">' +
          '<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">' +
          svg('navigation', 'h-5 w-5') +
          '</span>' +
          '<div>' +
          '<p class="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">' +
          esc(t('common.plusCode')) +
          '</p>' +
          '<p class="mt-1 text-sm font-semibold leading-relaxed text-ink" dir="ltr">' +
          esc(profile.plus_code) +
          '</p>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '<div class="mt-6 flex flex-col gap-3 sm:flex-row">' +
          '<a href="' +
          esc(profile.directions_url) +
          '" target="_blank" rel="noopener noreferrer" class="btn btn-primary">' +
          svg('navigation', 'h-4 w-4') +
          esc(t('common.directions')) +
          '</a>' +
          '<a href="tel:' +
          esc(profile.phone_intl) +
          '" class="btn btn-outline">' +
          svg('phone', 'h-4 w-4 text-brand-600') +
          '<span dir="ltr">' +
          esc(profile.phone) +
          '</span></a>' +
          '</div>' +
          '<a href="' +
          esc(profile.maps_place_url) +
          '" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 underline-offset-4 transition hover:text-brand-900 hover:underline">' +
          esc(t('map.openMaps')) +
          svg('external-link', 'h-3.5 w-3.5') +
          '</a>'
      ) +
      '</div>' +
      '<div class="lg:col-span-7">' +
      reveal(
        '<div class="overflow-hidden rounded-[2rem] border border-brand-900/5 bg-white p-2 shadow-card">' +
          '<iframe title="' +
          esc(t('map.iframeTitle')) +
          '" src="' +
          esc(embedUrl) +
          '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen class="h-[320px] w-full rounded-[1.6rem] border-0 sm:h-[400px]"></iframe>' +
          '</div>',
        '',
        120
      ) +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* ----------------------------------------------------------------- footer */

  function renderFooter() {
    var year = new Date().getFullYear();
    var confirmedServices = services.filter(function (service) {
      return service.is_active !== false;
    });
    var socials = [
      { key: 'facebook', label: t('footer.facebook'), url: profile.facebook_url, icon: svg('facebook', 'h-4 w-4') },
      { key: 'instagram', label: t('footer.instagram'), url: profile.instagram_url, icon: svg('instagram', 'h-4 w-4') }
    ];

    return (
      '<footer class="relative overflow-hidden bg-gradient-to-b from-brand-950 to-[#071a30] text-white">' +
      '<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"></div>' +
      '<div aria-hidden="true" class="dark-grid pointer-events-none absolute inset-0 opacity-40"></div>' +
      '<div class="container-x relative py-14 sm:py-16">' +
      '<div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">' +
      '<div class="lg:col-span-4">' +
      '<a href="#accueil" class="flex items-center gap-3" aria-label="' +
      esc(t('brand.full')) +
      '">' +
      '<span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-700">' +
      toothIcon('h-6 w-6') +
      '</span>' +
      '<span class="flex flex-col leading-none">' +
      '<span class="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-200">' +
      esc(t('brand.top')) +
      '</span>' +
      '<span class="mt-1 text-base font-extrabold text-white">' +
      esc(t('brand.main')) +
      '</span>' +
      '</span>' +
      '</a>' +
      '<p class="mt-5 max-w-sm text-sm leading-relaxed text-brand-100/75">' +
      esc(t('footer.tagline')) +
      '</p>' +
      '<p class="mt-7 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-200">' +
      esc(t('footer.follow')) +
      '</p>' +
      '<div class="mt-3 flex flex-wrap gap-2">' +
      socials
        .map(function (social) {
          if (isSafeHttpUrl(social.url)) {
            return (
              '<a href="' +
              esc(social.url) +
              '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20">' +
              social.icon +
              esc(social.label) +
              '</a>'
            );
          }
          return (
            '<span class="inline-flex items-center gap-2 rounded-full border border-dashed border-white/25 px-4 py-2 text-xs font-semibold text-brand-100/70" title="' +
            esc(t('footer.linkPending')) +
            '">' +
            social.icon +
            esc(social.label) +
            '<span class="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-brand-100">' +
            esc(t('footer.linkPending')) +
            '</span>' +
            '</span>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '<nav class="lg:col-span-2" aria-label="' +
      esc(t('footer.links')) +
      '">' +
      '<p class="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-200">' +
      esc(t('footer.links')) +
      '</p>' +
      '<ul class="mt-4 space-y-2.5">' +
      FOOTER_LINKS.map(function (link) {
        return (
          '<li><a href="' +
          link.href +
          '" class="text-sm font-semibold text-brand-100/80 transition hover:text-white">' +
          esc(t(link.key)) +
          '</a></li>'
        );
      }).join('') +
      '</ul>' +
      '</nav>' +
      '<div class="lg:col-span-3">' +
      '<p class="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-200">' +
      esc(t('footer.services')) +
      '</p>' +
      '<ul class="mt-4 space-y-2.5">' +
      confirmedServices
        .map(function (service) {
          return (
            '<li><a href="#services" class="text-sm font-semibold text-brand-100/80 transition hover:text-white">' +
            esc(pick(service, 'title')) +
            '</a></li>'
          );
        })
        .join('') +
      '</ul>' +
      '</div>' +
      '<div class="lg:col-span-3">' +
      '<p class="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-200">' +
      esc(t('footer.contact')) +
      '</p>' +
      '<ul class="mt-4 space-y-4 text-sm">' +
      '<li class="flex items-start gap-3">' +
      svg('phone', 'mt-0.5 h-4 w-4 shrink-0 text-brand-300') +
      '<a href="tel:' +
      esc(profile.phone_intl) +
      '" class="font-bold text-white transition hover:text-brand-200" dir="ltr">' +
      esc(profile.phone) +
      '</a>' +
      '</li>' +
      '<li class="flex items-start gap-3">' +
      svg('map-pin', 'mt-0.5 h-4 w-4 shrink-0 text-brand-300') +
      '<span class="leading-relaxed text-brand-100/80">' +
      esc(pick(profile, 'address')) +
      '</span>' +
      '</li>' +
      '<li class="flex items-start gap-3">' +
      svg('clock', 'mt-0.5 h-4 w-4 shrink-0 text-brand-300') +
      '<span class="leading-relaxed text-brand-100/80">' +
      esc(t('footer.sunday')) +
      '<br />' +
      esc(t('footer.otherDays')) +
      '</span>' +
      '</li>' +
      '</ul>' +
      '</div>' +
      '</div>' +
      '<div class="mt-12 border-t border-white/10 pt-6">' +
      '<p class="text-xs leading-relaxed text-brand-100/55">' +
      esc(t('footer.legalNote')) +
      '</p>' +
      '<div class="mt-4 flex flex-col gap-2 text-xs text-brand-100/60 sm:flex-row sm:items-center sm:justify-between">' +
      '<p>© ' +
      year +
      ' ' +
      esc(t('brand.full')) +
      '. ' +
      esc(t('footer.rights')) +
      '</p>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</footer>'
    );
  }

  /* -------------------------------------------------------------- floating */

  function renderFab() {
    return (
      '<a href="' +
      esc(buildWhatsAppUrl(profile.whatsapp, t('appointment.waGreeting'))) +
      '" target="_blank" rel="noopener noreferrer" aria-label="' +
      esc(t('fab.label')) +
      '" title="' +
      esc(t('fab.label')) +
      '" class="wa-ring group fixed bottom-5 end-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-[0_16px_34px_-10px_rgba(37,211,102,0.8)] transition hover:scale-105 hover:bg-wa-dark sm:bottom-6 sm:end-6">' +
      whatsAppIcon('relative z-10 h-7 w-7') +
      '<span class="pointer-events-none absolute end-full me-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-lg transition group-hover:opacity-100 lg:block">' +
      esc(t('fab.tooltip')) +
      '</span>' +
      '</a>'
    );
  }

  /* ------------------------------------------------------------------ render */

  function applyMeta() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = META.titles[state.lang] || META.titles.fr;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', META.descriptions[state.lang] || META.descriptions.fr);
    try {
      window.localStorage.setItem('bs-lang', state.lang);
    } catch (e) {
      /* ignore */
    }
  }

  var revealObserver = null;

  function initReveal() {
    var nodes = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!nodes.length) return;
    if (typeof IntersectionObserver === 'undefined') {
      Array.prototype.forEach.call(nodes, function (el) {
        el.classList.add('is-visible');
      });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
      );
    }
    Array.prototype.forEach.call(nodes, function (el) {
      revealObserver.observe(el);
    });
  }

  function syncHeader() {
    var header = document.getElementById('site-header');
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  function syncMenu() {
    var el = document.getElementById('mobile-menu');
    if (el) el.innerHTML = renderMobileMenu();
    document.body.style.overflow = state.menuOpen ? 'hidden' : '';
  }

  function render() {
    var app = document.getElementById('app');
    app.innerHTML =
      '<div class="flex min-h-screen flex-col bg-white">' +
      renderHeader() +
      '<div class="flex-1">' +
      '<main>' +
      renderHero() +
      renderTrust() +
      renderServices() +
      renderAbout() +
      renderCase() +
      renderGallery() +
      renderReviews() +
      renderHours() +
      renderEmergency() +
      renderAppointment(false) +
      renderFaq() +
      renderMap() +
      '</main>' +
      '</div>' +
      renderFooter() +
      renderFab() +
      '</div>' +
      '<div id="mobile-menu">' +
      renderMobileMenu() +
      '</div>';
    applyMeta();
    initReveal();
    syncHeader();
    syncMenu();
  }

  function rerenderAppointment() {
    var current = document.getElementById('rendez-vous');
    if (!current || !current.parentNode) return;
    var holder = document.createElement('div');
    holder.innerHTML = renderAppointment(true);
    var next = holder.firstElementChild;
    if (next) current.parentNode.replaceChild(next, current);
  }

  /* ----------------------------------------------------------------- actions */

  function setLang(code) {
    if (code !== 'fr' && code !== 'ar' && code !== 'en') return;
    if (code === state.lang) return;
    state.lang = code;
    render();
  }

  function selectService(slug) {
    state.form.service = slug;
    delete state.errors.service;
    state.result = null;
    rerenderAppointment();
    window.setTimeout(function () {
      var el = document.getElementById('rendez-vous');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  }

  function resetForm() {
    state.form = { name: '', phone: '', service: '', date: '', time: '', message: '' };
    state.errors = {};
    state.result = null;
    rerenderAppointment();
  }

  function validate() {
    var f = state.form;
    var errors = {};
    if (f.name.trim().length < 2) errors.name = t('appointment.errName');
    if (!isValidAlgerianPhone(f.phone)) errors.phone = t('appointment.errPhone');
    if (!f.service) errors.service = t('appointment.errService');
    if (!f.date) errors.date = t('appointment.errDate');
    else if (f.date < todayISO()) errors.date = t('appointment.errDatePast');
    if (!f.time) errors.time = t('appointment.errTime');
    return errors;
  }

  function handleSubmit() {
    var errors = validate();
    state.errors = errors;
    var keys = Object.keys(errors);
    if (keys.length > 0) {
      rerenderAppointment();
      var first = document.querySelector('[name="' + keys[0] + '"]');
      if (first && first.focus) first.focus();
      return;
    }

    var f = state.form;
    var selected = null;
    services.forEach(function (service) {
      if (service.slug === f.service) selected = service;
    });
    var baseTitle =
      f.service === 'autre' ? t('appointment.other') : pick(selected, 'title') || t('appointment.other');
    var serviceTitle =
      selected && selected.is_active === false ? baseTitle + ' (' + t('services.pendingBadge') + ')' : baseTitle;
    var dateLabel = formatDateLong(f.date, state.lang);

    var lines = [
      t('appointment.msgIntro'),
      t('appointment.msgName') + ': ' + f.name.trim(),
      t('appointment.msgPhone') + ': ' + f.phone.trim(),
      t('appointment.msgService') + ': ' + serviceTitle,
      t('appointment.msgDate') + ': ' + dateLabel,
      t('appointment.msgTime') + ': ' + f.time
    ];
    if (f.message.trim()) lines.push(t('appointment.msgNote') + ': ' + f.message.trim());
    lines.push('', t('appointment.msgThanks'));

    var waUrl = buildWhatsAppUrl(profile.whatsapp, lines.join('\n'));
    state.result = { waUrl: waUrl };
    rerenderAppointment();

    if (isMobileDevice()) {
      window.location.href = waUrl;
    } else {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  }

  /* ------------------------------------------------------------------ events */

  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[data-action]') : null;
    if (!target) return;
    var action = target.getAttribute('data-action');
    if (action === 'set-lang') {
      event.preventDefault();
      setLang(target.getAttribute('data-lang'));
    } else if (action === 'open-menu') {
      event.preventDefault();
      state.menuOpen = true;
      syncMenu();
    } else if (action === 'close-menu') {
      state.menuOpen = false;
      syncMenu();
    } else if (action === 'select-service') {
      event.preventDefault();
      selectService(target.getAttribute('data-slug'));
    } else if (action === 'reset-form') {
      event.preventDefault();
      resetForm();
    }
  });

  function onFieldChange(event) {
    var el = event.target;
    if (!el || !el.closest) return;
    if (!el.closest('#appointment-form')) return;
    var name = el.getAttribute('name');
    if (!name || !Object.prototype.hasOwnProperty.call(state.form, name)) return;
    state.form[name] = el.value;
    if (state.errors[name]) {
      delete state.errors[name];
      var errEl = document.getElementById('appt-' + name + '-error');
      if (errEl && errEl.parentNode) errEl.parentNode.removeChild(errEl);
      el.setAttribute('aria-invalid', 'false');
      el.removeAttribute('aria-describedby');
    }
  }

  document.addEventListener('input', onFieldChange);
  document.addEventListener('change', onFieldChange);

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || form.id !== 'appointment-form') return;
    event.preventDefault();
    handleSubmit();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && state.menuOpen) {
      state.menuOpen = false;
      syncMenu();
    }
  });

  window.addEventListener('scroll', syncHeader, { passive: true });

  /* -------------------------------------------------------------------- init */

  function detectLang() {
    try {
      var fromQuery = new URLSearchParams(window.location.search).get('lang');
      if (fromQuery === 'fr' || fromQuery === 'ar' || fromQuery === 'en') return fromQuery;
      var saved = window.localStorage.getItem('bs-lang');
      if (saved === 'fr' || saved === 'ar' || saved === 'en') return saved;
    } catch (e) {
      /* ignore */
    }
    return 'fr';
  }

  state.lang = detectLang();
  render();
})();
